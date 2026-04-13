import { db } from './dexie-store';
import { getFirebaseDb } from '@/lib/firebase/config';
import { collection, doc, setDoc } from 'firebase/firestore';

export class SyncManager {
  private static isSyncing = false;
  
  static init() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', this.syncDocs);
      // Run immediately if online
      if (navigator.onLine) {
        this.syncDocs();
      }
    }
  }

  static async syncDocs() {
    if (this.isSyncing) return;
    this.isSyncing = true;
    
    try {
      // Find all unsynced items in Dexie
      const pendingTasks = await db.tasks.where('status').equals('synced-pending').toArray();
      // Assume "synced-pending" is a custom status flag or any record updated offline.
      // For this implementation, we will push all tasks modified and set them to standard status.
      
      const firestoreDb = getFirebaseDb();
      
      for (const t of pendingTasks) {
        // Push to Firebase (Simulated or Real Collection Name)
        const ref = doc(collection(firestoreDb, 'tasks'), t.id);
        
        const payload = { ...t };
        // Reset status for firebase
        // payload.status = '...' // You'd resolve the correct status flag if needed
        
        await setDoc(ref, payload, { merge: true });
        
        // Mark as synced locally
        // await db.tasks.update(t.id, { sync_flag: false }); 
        // Based on whatever logic your App defines as "synced"
      }

      console.log(`[SyncManager] Synced ${pendingTasks.length} offline docs to Firebase`);
    } catch (e) {
      console.error("[SyncManager] Error while syncing docs:", e);
    } finally {
      this.isSyncing = false;
    }
  }
}
