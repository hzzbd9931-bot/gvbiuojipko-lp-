'use client';

import { Card, CardBody, Chip } from '@heroui/react';
import { 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  Clock,
  ExternalLink 
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';

interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  provider: string;
  plan: string;
  periodMonths: number;
  createdAt: string;
  providerPaymentId?: string;
}

interface PaymentHistoryProps {
  payments: Payment[];
}

export default function PaymentHistory({ payments }: PaymentHistoryProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'FAILED':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'PENDING':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <CreditCard className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'success';
      case 'FAILED':
        return 'danger';
      case 'PENDING':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      PENDING: 'قيد المعالجة',
      COMPLETED: 'مكتمل',
      FAILED: 'فشل',
      REFUNDED: 'مسترجع',
      CANCELLED: 'ملغى',
    };
    return statusMap[status] || status;
  };

  if (payments.length === 0) {
    return (
      <Card>
        <CardBody className="text-center py-12">
          <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400">لا توجد عمليات دفع سابقة</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {payments.map((payment) => (
        <Card key={payment.id} className="hover:border-teal-500/30 transition-colors">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                {getStatusIcon(payment.status)}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">
                      اشتراك {payment.plan}
                    </h4>
                    <Chip 
                      size="sm" 
                      color={getStatusColor(payment.status) as any}
                      variant="flat"
                    >
                      {getStatusText(payment.status)}
                    </Chip>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{payment.periodMonths} شهر</span>
                    <span>•</span>
                    <span className="capitalize">{payment.provider}</span>
                    <span>•</span>
                    <span>
                      {formatDistanceToNow(new Date(payment.createdAt), {
                        addSuffix: true,
                        locale: ar,
                      })}
                    </span>
                  </div>
                  {payment.providerPaymentId && (
                    <p className="text-xs text-gray-500 mt-1 font-mono">
                      {payment.providerPaymentId.slice(0, 30)}...
                    </p>
                  )}
                </div>
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-teal-400">
                  {payment.amount}
                </p>
                <p className="text-sm text-gray-400">{payment.currency}</p>
              </div>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
