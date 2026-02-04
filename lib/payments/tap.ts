import axios from 'axios';

const TAP_API_URL = 'https://api.tap.company/v2';
const TAP_SECRET_KEY = process.env.TAP_SECRET_KEY!;
const TAP_PUBLISHABLE_KEY = process.env.TAP_PUBLISHABLE_KEY!;

export interface TapChargeParams {
  amount: number;
  currency: 'SAR';
  customer: {
    first_name: string;
    last_name: string;
    email: string;
    phone: {
      country_code: string;
      number: string;
    };
  };
  source?: {
    id: string;
  };
  redirect: {
    url: string;
  };
  post?: {
    url: string;
  };
  description: string;
  metadata?: Record<string, string>;
  receipt?: {
    email: boolean;
    sms: boolean;
  };
}

export async function createTapCharge(params: TapChargeParams) {
  try {
    const response = await axios.post(`${TAP_API_URL}/charges`, params, {
      headers: {
        Authorization: `Bearer ${TAP_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Tap charge error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'فشل إنشاء عملية الدفع');
  }
}

export async function getTapCharge(chargeId: string) {
  try {
    const response = await axios.get(`${TAP_API_URL}/charges/${chargeId}`, {
      headers: {
        Authorization: `Bearer ${TAP_SECRET_KEY}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Get Tap charge error:', error.response?.data || error.message);
    throw new Error('فشل جلب بيانات الدفع');
  }
}

export async function refundTapCharge(chargeId: string, amount?: number) {
  try {
    const refundData: any = {
      charge_id: chargeId,
      reason: 'requested_by_customer',
    };

    if (amount) {
      refundData.amount = amount;
    }

    const response = await axios.post(`${TAP_API_URL}/refunds`, refundData, {
      headers: {
        Authorization: `Bearer ${TAP_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Tap refund error:', error.response?.data || error.message);
    throw new Error('فشل استرجاع المبلغ');
  }
}

export async function createTapCheckoutSession(
  amount: number,
  customerName: string,
  customerEmail: string,
  customerPhone: string,
  description: string,
  metadata: Record<string, string>
) {
  const nameParts = customerName.split(' ');
  const firstName = nameParts[0] || customerName;
  const lastName = nameParts.slice(1).join(' ') || customerName;

  const params: TapChargeParams = {
    amount,
    currency: 'SAR' as const,
    customer: {
      first_name: firstName,
      last_name: lastName,
      email: customerEmail,
      phone: {
        country_code: '966',
        number: customerPhone.replace(/^(966|\+966|0)/, ''),
      },
    },
    redirect: {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?provider=tap`,
    },
    post: {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/tap`,
    },
    description,
    metadata,
    receipt: {
      email: true,
      sms: true,
    },
  };

  try {
    const response = await axios.post(`${TAP_API_URL}/charges`, params, {
      headers: {
        Authorization: `Bearer ${TAP_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Tap checkout error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'فشل إنشاء جلسة الدفع');
  }
}

export { TAP_PUBLISHABLE_KEY };
