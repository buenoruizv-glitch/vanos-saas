import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { adminDb } from '@/lib/firebase/admin';

// Require Node.js for Firebase Admin and Stripe Crypto
export const runtime = 'nodejs';

// Configurar fallback si faltan claves temporales
const stripeUrl = process.env.STRIPE_SECRET_KEY || 'sk_test_mocked_for_build';
const stripe = new Stripe(stripeUrl, {
  apiVersion: '2025-02-24.acacia',
  typescript: true,
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');

  let event: Stripe.Event;

  try {
    if (!endpointSecret) {
      console.warn("⚠️ [STRIPE-WEBHOOK]: Falta STRIPE_WEBHOOK_SECRET. Bypass validación de seguridad (Solo Modo Demo/Dev).");
      event = JSON.parse(body);
    } else {
      if (!sig) throw new Error('Missing stripe-signature header');
      event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    }
  } catch (err: any) {
    console.error(`Webhook Signature Error: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Manejo de eventos concretos de Stripe
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const tenantId = session.metadata?.tenantId;
        const amount = session.amount_total;
        
        console.log(`[STRIPE-WEBHOOK]: Evento pago completado ${amount} cents, tenantId=${tenantId}`);

        if (adminDb && tenantId) {
          await adminDb.collection('tenants').doc(tenantId).set({
            subscription: {
              active: true,
              planId: session.metadata?.planId || 'pro',
              updatedAt: new Date().toISOString(),
              customerId: session.customer as string,
            }
          }, { merge: true });
          console.log(`[STRIPE-WEBHOOK]: Firestore actualizado base tenant ${tenantId}.`);
        } else {
          console.warn("[STRIPE-WEBHOOK]: Firebase Admin no inicializado o metadata sin tenantId.");
        }
        break;
      }
      
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const tenantId = subscription.metadata?.tenantId;
        
        if (adminDb && tenantId) {
          await adminDb.collection('tenants').doc(tenantId).set({
            subscription: {
              active: false,
              updatedAt: new Date().toISOString(),
            }
          }, { merge: true });
          console.log(`[STRIPE-WEBHOOK]: Cancelada suscripción en tenant ${tenantId}.`);
        }
        break;
      }

      default:
        console.log(`[STRIPE-WEBHOOK]: Evento no manejado tipo ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err: any) {
    console.error(`[STRIPE-WEBHOOK]: Ejecución fallida.`, err);
    return NextResponse.json({ error: 'Server handler execution error' }, { status: 500 });
  }
}
