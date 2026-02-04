import { createStripeCheckout } from './stripe';
import { createMoyasarCheckout } from './moyasar';
import { createTapCheckoutSession } from './tap';
import { createPayTabsPayment } from './paytabs';
import prisma from '../prisma';
import { sendEmail, emailTemplates } from '../email-templates';

export type PaymentProvider = 'stripe' | 'moyasar' | 'tap' | 'paytabs';

export interface PaymentParams {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  plan: 'PRO' | 'ENTERPRISE';
  period: 'monthly' | 'yearly';
  amount: number;
  provider: PaymentProvider;
}

export async function createPayment(params: PaymentParams) {
  const {
    userId,
    userName,
    userEmail,
    userPhone,
    plan,
    period,
    amount,
    provider,
  } = params;

  const description = `MedResearch PRO - ${plan} - ${period === 'yearly' ? 'سنوي' : 'شهري'}`;
  const periodMonths = period === 'yearly' ? 12 : 1;

  // إنشاء سجل دفع في قاعدة البيانات
  const payment = await prisma.payment.create({
    data: {
      userId,
      amount,
      currency: 'SAR',
      status: 'PENDING',
      provider,
      plan: plan as 'PRO' | 'ENTERPRISE',
      periodMonths,
    },
  });

  const metadata = {
    paymentId: payment.id,
    userId,
    plan,
    period,
    periodMonths: periodMonths.toString(),
  };

  let result: any;

  try {
    switch (provider) {
      case 'stripe':
        result = await createStripeCheckout({
          userId,
          userEmail,
          userName,
          plan,
          period,
          amount,
          currency: 'SAR',
        });
        break;

      case 'moyasar':
        result = await createMoyasarCheckout(amount, description, metadata);
        break;

      case 'tap':
        if (!userPhone) {
          throw new Error('رقم الهاتف مطلوب لـ Tap Payments');
        }
        result = await createTapCheckoutSession(
          amount,
          userName,
          userEmail,
          userPhone,
          description,
          metadata
        );
        break;

      case 'paytabs':
        if (!userPhone) {
          throw new Error('رقم الهاتف مطلوب لـ PayTabs');
        }
        result = await createPayTabsPayment({
          cart_id: payment.id,
          cart_description: description,
          cart_amount: amount,
          cart_currency: 'SAR',
          customer_details: {
            name: userName,
            email: userEmail,
            phone: userPhone,
            country: 'SA',
          },
          callback: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/paytabs`,
          return: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?provider=paytabs`,
        });
        break;

      default:
        throw new Error('بوابة دفع غير مدعومة');
    }

    // تحديث سجل الدفع برقم المعاملة
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        providerPaymentId: result.id || result.payment_id || result.tran_ref,
      },
    });

    return {
      paymentId: payment.id,
      checkoutUrl: result.url || result.redirect_url || result.transaction?.url,
      provider,
      providerData: result,
    };
  } catch (error: any) {
    // في حالة الخطأ، تحديث حالة الدفع
    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: 'FAILED' },
    });
    throw error;
  }
}

export async function handlePaymentSuccess(
  paymentId: string,
  providerPaymentId: string,
  provider: PaymentProvider
) {
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { user: true },
  });

  if (!payment) {
    throw new Error('Payment not found');
  }

  if (payment.status === 'COMPLETED') {
    return payment; // Already processed
  }

  // تحديث حالة الدفع
  await prisma.payment.update({
    where: { id: paymentId },
    data: {
      status: 'COMPLETED',
      providerPaymentId,
      updatedAt: new Date(),
    },
  });

  // تحديث خطة المستخدم
  const expiresAt = new Date();
  expiresAt.setMonth(expiresAt.getMonth() + payment.periodMonths);

  await prisma.user.update({
    where: { id: payment.userId },
    data: {
      plan: payment.plan,
      planExpiresAt: expiresAt,
    },
  });

  // إرسال إشعار للمستخدم (معطل مؤقتاً - جدول Notification غير موجود)
  // await prisma.notification.create({
  //   data: {
  //     userId: payment.userId,
  //     type: 'PAYMENT_SUCCESS',
  //     title: 'تم الدفع بنجاح! 🎉',
  //     message: `تم تفعيل اشتراكك في خطة ${payment.plan} بنجاح. صالح حتى ${expiresAt.toLocaleDateString('ar-SA')}`,
  //     data: { paymentId, amount: payment.amount },
  //   },
  // });

  // إرسال بريد إلكتروني للمستخدم
  if (payment.user.email) {
    await sendEmail({
      to: payment.user.email,
      subject: 'تم تفعيل اشتراكك في MedResearch PRO 🎉',
      html: emailTemplates.paymentSuccess(
        payment.user.name || 'المستخدم',
        payment.plan,
        payment.amount,
        payment.currency
      ),
    });
  }

  return payment;
}
