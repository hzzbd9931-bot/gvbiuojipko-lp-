'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardBody, CardHeader, Input, Button, Divider } from '@heroui/react';
import { Plus, Mail, ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!email) {
      setError('يرجى إدخال البريد الإلكتروني');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ ما');
      }

      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ ما');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        </div>
        
        <Card className="relative z-10 bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl max-w-md w-full">
          <CardBody className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">تم إرسال الرابط!</h2>
            <p className="text-slate-400 mb-6">
              إذا كان البريد الإلكتروني مسجلاً لدينا، ستصلك رسالة تحتوي على رابط إعادة تعيين كلمة المرور.
            </p>
            <p className="text-slate-500 text-sm mb-6">
              يرجى التحقق من صندوق الوارد والرسائل غير المرغوب فيها.
            </p>
            <Button
              as={Link}
              href="/login"
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6"
            >
              <ArrowRight className="w-5 h-5 ml-2" />
              العودة لتسجيل الدخول
            </Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        <div 
          className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(20,184,166,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div 
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Plus className="w-6 h-6 text-white" strokeWidth={3} />
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-black tracking-tight">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-sm font-bold mr-2">PRO</span>
              </h1>
            </div>
          </Link>
        </div>

        {/* Card */}
        <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl">
          <CardHeader className="flex flex-col gap-1 pb-0 pt-6 px-6">
            <h2 className="text-2xl font-bold text-white">نسيت كلمة المرور؟</h2>
            <p className="text-slate-400 text-sm">أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين</p>
          </CardHeader>
          <CardBody className="px-6 py-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-3 text-rose-400 text-sm text-center">
                  {error}
                </div>
              )}

              <Input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onValueChange={setEmail}
                startContent={<Mail className="w-5 h-5 text-slate-400" />}
                classNames={{
                  input: "text-white text-base",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6"
              >
                {!isLoading && <ArrowLeft className="w-5 h-5 ml-2" />}
                إرسال رابط إعادة التعيين
              </Button>
            </form>

            <Divider className="my-6 bg-white/10" />

            <div className="text-center">
              <p className="text-slate-400 text-sm">
                تذكرت كلمة المرور؟{' '}
                <Link href="/login" className="text-teal-400 font-semibold hover:text-teal-300 transition-colors">
                  تسجيل الدخول
                </Link>
              </p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
