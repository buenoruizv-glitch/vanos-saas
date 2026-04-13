import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { adminDb } from '@/lib/firebase/admin';

export const runtime = 'nodejs';

// Interface para el cuerpo esperado en el servidor
interface SignRequest {
  documentId: string;
  clientId: string;
  tenantId?: string; // Para saber dónde grabar
  contractType: string;
  signatureBase64: string; 
  agreedToTerms: boolean;
  contentSnapshot: object; // Los datos exactos leídos por el usuario (ej: Daños o Alquiler)
}

/**
 * Validador eIDAS - Emulador MVP
 * En producción este microservicio debe contactar a un Proveedor de Servicios de Confianza (eIDAS TSP).
 * Usamos Node Crypto para emitir un hash digital que asegura que el documento
 * no mutó posterior a la firma, y lo grabamos de forma persistente en Firestore Admin.
 */
export async function POST(request: Request) {
  try {
    const payload: SignRequest = await request.json();

    if (!payload.signatureBase64 || !payload.agreedToTerms) {
      return NextResponse.json({ error: 'Falta evidencia de firma explícita' }, { status: 400 });
    }

    const tenantIdContext = payload.tenantId || 'tenant1'; // Fallback a entorno demo

    // 1. Convertimos la representación física del contrato y la firma en un buffer determinista
    const digestDataString = JSON.stringify({
      docId: payload.documentId,
      clientId: payload.clientId,
      content: payload.contentSnapshot,
      timestamp: new Date().toISOString(),
      signature: payload.signatureBase64,
    });
    
    // 2. Aplicar Hash Inmutable (SHA-256) garantizando no-repudio
    const hashHex = crypto.createHash('sha256').update(digestDataString).digest('hex');

    // 3. Empaqueta el Certificado
    const certificate = {
      hash: hashHex,
      algorithm: 'SHA-256',
      timestamp: new Date().toISOString(),
      validSigs: [payload.clientId],
      status: 'SEALED_VALID',
      provider: 'VanOS Backend TSP',
      documentId: payload.documentId,
      contractType: payload.contractType,
    };

    // 4. Escribir a Firebase Admin
    if (adminDb) {
      await adminDb
        .collection('tenants')
        .doc(tenantIdContext)
        .collection('contracts')
        .doc(payload.documentId)
        .set(certificate, { merge: true });
        
      console.log(`[eIDAS] Contrato firmado y sellado exitosamente. DocId: ${payload.documentId}, Hash: ${hashHex.substring(0,8)}...`);
    } else {
      console.warn('[eIDAS] Firebase Admin DB no activo. Firma emulada, no se guardó en BD.');
    }

    return NextResponse.json({
      success: true,
      message: 'Firma certificada correctamente',
      certificate,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Error generando firma eIDAS:', error);
    return NextResponse.json({ error: 'Fallo criptográfico interno' }, { status: 500 });
  }
}
