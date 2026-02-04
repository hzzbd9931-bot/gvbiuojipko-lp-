'use client';

import { useEffect, useState } from 'react';
import { generateGeminiText } from '@/lib/gemini';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardBody, Button, Spinner } from '@heroui/react';
import { CheckCircle, Crown, ArrowLeft, Sparkles } from 'lucide-react';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [geminiText, setGeminiText] = useState<string>('');

  useEffect(() => {
    // يمكن إضافة التحقق من session_id هنا
    const timer = setTimeout(() => setIsLoading(false), 1500);
    // مثال: توليد نص ترحيبي باستخدام Gemini
    generateGeminiText(
      'أنت مساعد طبي متخصص. لا ترد إلا على الأسئلة الطبية المعقدة فقط. إذا طُلب منك أي شيء غير طبي، اعتذر ووضح أنك مخصص فقط للمجال الطبي. الآن: اكتب ملخصًا طبيًا معقدًا حول بحث طبي حديث أو دراسة سريرية أو دراسة حالة، وقدم المعلومات بطريقة علمية دقيقة وبأسلوب بشري احترافي، مع التركيز على التفاصيل الطبية المتقدمة.'
    ).then(setGeminiText).catch(() => setGeminiText(''));
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" color="success" />
          <p className="text-white mt-4">جاري تأكيد الدفع...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        <div 
          className="absolute top-[30%] left-[30%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <Card className="relative z-10 bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl max-w-md w-full">
        <CardBody className="p-8 text-center">
          {/* Success Animation */}
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center mx-auto animate-pulse">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2">
              <Sparkles className="w-8 h-8 text-amber-400 animate-bounce" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">تم الدفع بنجاح! 🎉</h1>
          <p className="text-slate-400 mb-6">
            شكراً لاشتراكك في MedResearch PRO
          </p>
          {geminiText && (
            <div className="bg-emerald-900/20 text-emerald-300 rounded-xl p-4 mb-4 animate-fade-in">
              {geminiText}
            </div>
          )}

          {/* Plan Info */}
          <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 rounded-2xl p-6 mb-6 border border-amber-500/30">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">PRO</span>
            </div>
            <p className="text-amber-400">تم تفعيل اشتراكك بنجاح</p>
          </div>

          {/* Benefits */}
          <div className="text-right mb-6 space-y-2">
            <p className="text-slate-300 text-sm">✓ 50+ تخصص طبي</p>
            <p className="text-slate-300 text-sm">✓ أبحاث غير محدودة</p>
            <p className="text-slate-300 text-sm">✓ دراسات سريرية وحالات</p>
            <p className="text-slate-300 text-sm">✓ تصدير PDF</p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button
              as={Link}
              href="/pro"
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6"
              endContent={<ArrowLeft className="w-5 h-5" />}
            >
              ابدأ البحث الآن
            </Button>
            <Button
              as={Link}
              href="/dashboard"
              variant="flat"
              className="w-full bg-white/5 text-slate-300"
            >
              الذهاب للوحة التحكم
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
