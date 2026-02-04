import { NextRequest, NextResponse } from 'next/server';
import { getTapCharge } from '@/lib/payments/tap';
import { handlePaymentSuccess } from '@/lib/payments/payment-manager';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const chargeId = body.id;

    const charge = await getTapCharge(chargeId);

    if (charge.status === 'CAPTURED') {
      const metadata = charge.metadata || {};
      const paymentId = metadata.paymentId;

      if (paymentId) {
        await handlePaymentSuccess(paymentId, chargeId, 'tap');
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Tap webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
