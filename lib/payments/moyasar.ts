import axios from 'axios';

const MOYASAR_API_URL = 'https://api.moyasar.com/v1';
const MOYASAR_SECRET_KEY = process.env.MOYASAR_SECRET_KEY!;
const MOYASAR_PUBLISHABLE_KEY = process.env.MOYASAR_PUBLISHABLE_KEY!;

export interface MoyasarPaymentParams {
  amount: number; // بالهللات
  currency: 'SAR';
  description: string;
  callback_url: string;
  source?: {
    type: 'creditcard' | 'applepay' | 'stcpay' | 'mada';
    name?: string;
    number?: string;
    cvc?: string;
    month?: string;
    year?: string;
  };
  metadata?: Record<string, string>;
}

export async function createMoyasarPayment(params: MoyasarPaymentParams) {
  try {
    const response = await axios.post(
      `${MOYASAR_API_URL}/payments`,
      params,
      {
        auth: {
          username: MOYASAR_SECRET_KEY,
          password: '',
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Moyasar payment error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'فشل إنشاء عملية الدفع');
  }
}

export async function createMoyasarCheckout(
  amount: number,
  description: string,
  metadata: Record<string, string>
) {
  const params = {
    amount: Math.round(amount * 100), // تحويل لهللات
    currency: 'SAR' as const,
    description,
    callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/moyasar`,
    publishable_api_key: MOYASAR_PUBLISHABLE_KEY,
    metadata,
  };

  try {
    const response = await axios.post(
      `${MOYASAR_API_URL}/payments`,
      params,
      {
        auth: {
          username: MOYASAR_SECRET_KEY,
          password: '',
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Moyasar checkout error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'فشل إنشاء جلسة الدفع');
  }
}

export async function getMoyasarPayment(paymentId: string) {
  try {
    const response = await axios.get(
      `${MOYASAR_API_URL}/payments/${paymentId}`,
      {
        auth: {
          username: MOYASAR_SECRET_KEY,
          password: '',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Get Moyasar payment error:', error.response?.data || error.message);
    throw new Error('فشل جلب بيانات الدفع');
  }
}

export async function refundMoyasarPayment(paymentId: string, amount?: number) {
  try {
    const response = await axios.post(
      `${MOYASAR_API_URL}/payments/${paymentId}/refund`,
      amount ? { amount: Math.round(amount * 100) } : {},
      {
        auth: {
          username: MOYASAR_SECRET_KEY,
          password: '',
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Moyasar refund error:', error.response?.data || error.message);
    throw new Error('فشل استرجاع المبلغ');
  }
}

export { MOYASAR_PUBLISHABLE_KEY };
