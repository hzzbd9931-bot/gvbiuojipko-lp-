import { NextRequest, NextResponse } from 'next/server';
import { getMoyasarPayment } from '@/lib/payments/moyasar';
import { handlePaymentSuccess } from '@/lib/payments/payment-manager';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (type === 'payment_paid') {
      const paymentId = data.id;
      
      // التحقق من الدفع من Moyasar
      const payment = await getMoyasarPayment(paymentId);

      if (payment.status === 'paid') {
        const metadata = payment.metadata || {};
        const dbPaymentId = metadata.paymentId;

        if (dbPaymentId) {
          await handlePaymentSuccess(dbPaymentId, paymentId, 'moyasar');
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Moyasar webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
