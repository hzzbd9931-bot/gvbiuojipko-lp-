'use client';

import { Card, CardBody, Button, Progress, Chip } from '@heroui/react';
import { Crown, ArrowUpRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface UpgradeBannerProps {
  currentPlan: 'FREE' | 'PRO' | 'ENTERPRISE';
  planExpiresAt?: Date | null;
}

export default function UpgradeBanner({ currentPlan, planExpiresAt }: UpgradeBannerProps) {
  if (currentPlan !== 'FREE') {
    // عرض معلومات الاشتراك للخطط المدفوعة
    const daysRemaining = planExpiresAt 
      ? Math.ceil((new Date(planExpiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      : 0;

    return (
      <Card className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/20">
        <CardBody className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-6 h-6 text-teal-400" />
              <div>
                <h3 className="font-bold text-white">خطة {currentPlan}</h3>
                <p className="text-sm text-gray-400">
                  {daysRemaining > 0 
                    ? `${daysRemaining} يوم متبقي` 
                    : 'الاشتراك نشط'}
                </p>
              </div>
            </div>
            {currentPlan === 'PRO' && (
              <Button
                as={Link}
                href="/pricing"
                size="sm"
                variant="flat"
                className="bg-amber-500/20 text-amber-400"
              >
                ترقية للـ Enterprise
              </Button>
            )}
          </div>
        </CardBody>
      </Card>
    );
  }

  // بانر الترقية للخطة المجانية
  return (
    <Card className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 border border-amber-500/30">
      <CardBody className="p-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white mb-1">ارتقِ إلى PRO واحصل على المزيد!</h3>
              <p className="text-slate-300 text-sm">
                أبحاث غير محدودة، +50 تخصص طبي، تصدير PDF/Word، وأولوية في الدعم
              </p>
            </div>
          </div>
          <Button 
            as={Link} 
            href="/pricing"
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shrink-0"
            endContent={<ArrowUpRight className="w-4 h-4" />}
          >
            عرض الخطط
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
