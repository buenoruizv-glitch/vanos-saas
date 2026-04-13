import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Las Secret Keys deben mantenerse seguras en el servidor (en Vercel configuraremos esto en Settings > Environment Variables)
// Fallback con un "Dummy Key" para que el type-checker no sufra en build. 
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mocked_for_build', {
  apiVersion: '2026-03-25.dahlia',
  typescript: true,
});

export const runtime = 'nodejs'; // Stripe SDK usa librerías nativas TCP que corren mejor en el Edge node / Serverless Function.

export async function POST(request: Request) {
  try {
    const { amount, currency = 'eur', description, metadata } = await request.json();

    if (!amount) {
      return NextResponse.json({ error: 'Monto de pago no provisto' }, { status: 400 });
    }

    // Si falta la Key real, en entorno de desarrollo devolvemos una simulación de éxito
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_mocked_for_build') {
      console.warn("⚠️ Stripe ejecutado en modo desconectado. Faltan claves en el archivo .env.");
      return NextResponse.json({
        id: 'cs_test_dummy_fallback',
        url: 'https://checkout.stripe.dev/test_mocked',
        warning: 'Modo dummy: Provisiónanos STRIPE_SECRET_KEY para conectar la pasarela.'
      });
    }

    // Creación de una sesión de Checkout válida para B2B
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: description || 'Servicio VanOS SaaS',
            },
            unit_amount: amount, // En Céntimos (ej. 1000 = 10€)
          },
          quantity: 1,
        },
      ],
      metadata: metadata || {},
      mode: 'payment',
      // Enrutamientos dinámicos cuando se deploye en vercel
      success_url: `${request.headers.get('origin') || 'http://localhost:3000'}/admin/dashboard?payment=success`,
      cancel_url: `${request.headers.get('origin') || 'http://localhost:3000'}/admin/dashboard?payment=cancelled`,
    });

    return NextResponse.json({ id: session.id, url: session.url }, { status: 200 });
  } catch (error: any) {
    console.error('Stripe error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
