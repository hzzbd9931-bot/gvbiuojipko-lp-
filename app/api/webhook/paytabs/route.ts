import { NextRequest, NextResponse } from 'next/server';
import { verifyPayTabsPayment } from '@/lib/payments/paytabs';
import { handlePaymentSuccess } from '@/lib/payments/payment-manager';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tran_ref, cart_id } = body;

    const payment = await verifyPayTabsPayment(tran_ref);

    if (payment.payment_result?.response_status === 'A') {
      // البحث عن سجل الدفع باستخدام cart_id
      const dbPayment = await prisma.payment.findUnique({
        where: { id: cart_id },
      });

      if (dbPayment) {
        await handlePaymentSuccess(cart_id, tran_ref, 'paytabs');
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('PayTabs webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
