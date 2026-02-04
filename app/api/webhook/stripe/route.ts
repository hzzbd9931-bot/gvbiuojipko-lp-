import { NextRequest, NextResponse } from 'next/server';
import { verifyStripeWebhook } from '@/lib/payments/stripe';
import { handlePaymentSuccess } from '@/lib/payments/payment-manager';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'No signature' }, { status: 400 });
    }

    const event = await verifyStripeWebhook(body, signature);

    if (!event) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      const { userId, plan, periodMonths } = session.metadata;

      // البحث عن سجل الدفع
      const payment = await prisma.payment.findFirst({
        where: {
          userId,
          providerPaymentId: session.id,
          status: 'PENDING',
        },
      });

      if (payment) {
        await handlePaymentSuccess(payment.id, session.id, 'stripe');
      }
    }

        // تحديث سجل الدفع

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Stripe webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
