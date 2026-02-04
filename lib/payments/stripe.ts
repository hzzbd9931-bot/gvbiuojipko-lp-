import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia' as any,
});

export interface CreateCheckoutParams {
  userId: string;
  userEmail: string;
  userName: string;
  plan: 'PRO' | 'ENTERPRISE';
  period: 'monthly' | 'yearly';
  amount: number;
  currency: 'SAR' | 'USD';
}

export async function createStripeCheckout(params: CreateCheckoutParams) {
  const { userId, userEmail, userName, plan, period, amount, currency } = params;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'], // فيزا، ماستركارد، مدى
    line_items: [
      {
        price_data: {
          currency: currency.toLowerCase(),
          product_data: {
            name: `MedResearch PRO - ${plan}`,
            description: `اشتراك ${period === 'yearly' ? 'سنوي' : 'شهري'} في MedResearch PRO`,
            images: [`${process.env.NEXT_PUBLIC_APP_URL}/logo.png`],
          },
          unit_amount: Math.round(amount * 100), // تحويل للهللات/سنتات
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}&provider=stripe`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    customer_email: userEmail,
    client_reference_id: userId,
    metadata: {
      userId,
      plan,
      period,
      periodMonths: period === 'yearly' ? '12' : '1',
    },
    billing_address_collection: 'auto',
    phone_number_collection: {
      enabled: true,
    },
    locale: 'ar', // واجهة عربية
    payment_intent_data: {
      description: `MedResearch PRO - ${plan} - ${userName}`,
      metadata: {
        userId,
        plan,
        period,
      },
    },
  });

  return session;
}

export async function verifyStripeWebhook(
  payload: string | Buffer,
  signature: string
): Promise<Stripe.Event | null> {
  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    return event;
  } catch (error) {
    console.error('Webhook verification failed:', error);
    return null;
  }
}

export async function retrieveStripeSession(sessionId: string) {
  return await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['payment_intent'],
  });
}

export async function createStripeRefund(paymentIntentId: string, amount?: number) {
  return await stripe.refunds.create({
    payment_intent: paymentIntentId,
    amount: amount ? Math.round(amount * 100) : undefined,
    reason: 'requested_by_customer',
  });
}

export { stripe };
