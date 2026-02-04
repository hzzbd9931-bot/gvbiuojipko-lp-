import axios from 'axios';

const PAYTABS_API_URL = 'https://secure.paytabs.sa/payment/request';
const PAYTABS_PROFILE_ID = process.env.PAYTABS_PROFILE_ID!;
const PAYTABS_SERVER_KEY = process.env.PAYTABS_SERVER_KEY!;

export interface PayTabsPaymentParams {
  cart_id: string;
  cart_description: string;
  cart_amount: number;
  cart_currency: 'SAR';
  customer_details: {
    name: string;
    email: string;
    phone: string;
    street1?: string;
    city?: string;
    state?: string;
    country: string;
    zip?: string;
  };
  callback: string;
  return: string;
}

export async function createPayTabsPayment(params: PayTabsPaymentParams) {
  const payload = {
    profile_id: PAYTABS_PROFILE_ID,
    tran_type: 'sale',
    tran_class: 'ecom',
    ...params,
  };

  try {
    const response = await axios.post(PAYTABS_API_URL, payload, {
      headers: {
        Authorization: PAYTABS_SERVER_KEY,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('PayTabs payment error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'فشل إنشاء عملية الدفع');
  }
}

export async function verifyPayTabsPayment(tranRef: string) {
  try {
    const response = await axios.post(
      'https://secure.paytabs.sa/payment/query',
      {
        profile_id: PAYTABS_PROFILE_ID,
        tran_ref: tranRef,
      },
      {
        headers: {
          Authorization: PAYTABS_SERVER_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('PayTabs verify error:', error.response?.data || error.message);
    throw new Error('فشل التحقق من الدفع');
  }
}

export async function refundPayTabsPayment(tranRef: string, amount: number) {
  try {
    const response = await axios.post(
      'https://secure.paytabs.sa/payment/refund',
      {
        profile_id: PAYTABS_PROFILE_ID,
        tran_ref: tranRef,
        cart_amount: amount,
        cart_currency: 'SAR',
        tran_type: 'refund',
        tran_class: 'ecom',
      },
      {
        headers: {
          Authorization: PAYTABS_SERVER_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('PayTabs refund error:', error.response?.data || error.message);
    throw new Error('فشل استرجاع المبلغ');
  }
}
