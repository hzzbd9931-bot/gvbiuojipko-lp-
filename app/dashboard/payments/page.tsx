'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { Card, CardBody, Spinner } from '@heroui/react';
import { CreditCard, Receipt } from 'lucide-react';
import PaymentHistory from '@/components/dashboard/PaymentHistory';

export default function PaymentsPage() {
  const { data: session, status } = useSession();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session) {
      fetchPayments();
    }
  }, [session]);

  const fetchPayments = async () => {
    try {
      const response = await fetch('/api/payments/history');
      const data = await response.json();
      setPayments(data.payments || []);
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Receipt className="w-8 h-8 text-teal-400" />
          <div>
            <h1 className="text-3xl font-bold">سجل المدفوعات</h1>
            <p className="text-gray-400">جميع معاملاتك المالية</p>
          </div>
        </div>

        <PaymentHistory payments={payments} />
      </div>
    </div>
  );
}
