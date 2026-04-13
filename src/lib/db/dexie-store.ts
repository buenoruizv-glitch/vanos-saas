import Dexie, { type Table } from 'dexie';

// Define the schemas for offline entities
export interface OfflineTask {
  id?: string;
  type: string;
  vehicle: string;
  plate: string;
  priority: string;
  status: string;
  assignee: string;
  notes?: string;
  synced: boolean;
  updatedAt: number;
}

export interface OfflineCheckin {
  id?: string;
  bookingId: string;
  plate: string;
  exteriorChecked: number[];
  interiorChecked: number[];
  fuelLevel: number;
  waterLevel: number;
  synced: boolean;
  timestamp: number;
}

export class VanOSDatabase extends Dexie {
  tasks!: Table<OfflineTask, string>;
  checkins!: Table<OfflineCheckin, string>;

  constructor() {
    super('VanOSDatabase');
    
    this.version(1).stores({
      tasks: 'id, type, status, synced',
      checkins: '++id, bookingId, synced, timestamp',
    });
  }
}

// Singleton helper
export const db = new VanOSDatabase();
