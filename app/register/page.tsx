'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Checkbox,
  Divider,
} from '@heroui/react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Plus,
  ArrowLeft,
  User,
  Phone,
  CheckCircle,
} from 'lucide-react';

// أيقونات مخصصة للشركات
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const AppleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSocialRegister = (provider: string) => {
    setSocialLoading(provider);
    setTimeout(() => {
      alert(`جاري التسجيل عبر ${provider}...`);
      setSocialLoading(null);
    }, 1500);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // التحقق من البيانات
    if (!formData.name || !formData.email || !formData.password) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
      setIsLoading(false);
      return;
    }

    if (!acceptTerms) {
      setError('يجب الموافقة على الشروط والأحكام');
      setIsLoading(false);
      return;
    }

    // محاكاة إنشاء الحساب
    setTimeout(() => {
      setSuccess(true);
      setIsLoading(false);
    }, 2000);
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
            <h2 className="text-2xl font-bold text-white mb-3">تم إنشاء الحساب بنجاح!</h2>
            <p className="text-slate-400 mb-6">يمكنك الآن تسجيل الدخول والبدء في استخدام المنصة</p>
            <Button
              as={Link}
              href="/login"
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6"
            >
              <ArrowLeft className="w-5 h-5 ml-2" />
              تسجيل الدخول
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
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-teal-500/30">
                <Plus className="w-8 h-8 text-white" strokeWidth={3} />
              </div>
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

        {/* Register Card */}
        <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl">
          <CardHeader className="flex flex-col gap-1 pb-0 pt-6 px-6">
            <h2 className="text-2xl font-bold text-white">إنشاء حساب جديد</h2>
            <p className="text-slate-400 text-sm">انضم إلينا وابدأ رحلتك البحثية</p>
          </CardHeader>
          <CardBody className="px-6 py-6">
            {/* Social Register Buttons */}
            <div className="space-y-3 mb-6">
              <Button
                className="w-full bg-white hover:bg-gray-100 text-gray-800 font-medium py-6"
                onPress={() => handleSocialRegister('Google')}
                isLoading={socialLoading === 'Google'}
              >
                {socialLoading !== 'Google' && <GoogleIcon />}
                <span className="mr-2">التسجيل مع Google</span>
              </Button>
              
              <Button
                className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-medium py-6"
                onPress={() => handleSocialRegister('Facebook')}
                isLoading={socialLoading === 'Facebook'}
              >
                {socialLoading !== 'Facebook' && <FacebookIcon />}
                <span className="mr-2">التسجيل مع Facebook</span>
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  className="w-full bg-black hover:bg-gray-900 text-white font-medium py-6"
                  onPress={() => handleSocialRegister('Apple')}
                  isLoading={socialLoading === 'Apple'}
                >
                  {socialLoading !== 'Apple' && <AppleIcon />}
                  <span className="mr-2">Apple</span>
                </Button>
                
                <Button
                  className="w-full bg-black hover:bg-gray-900 text-white font-medium py-6"
                  onPress={() => handleSocialRegister('X')}
                  isLoading={socialLoading === 'X'}
                >
                  {socialLoading !== 'X' && <TwitterIcon />}
                  <span className="mr-2">X</span>
                </Button>
              </div>
            </div>

            <div className="relative my-6">
              <Divider className="bg-white/10" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f1419] px-4 text-slate-500 text-sm">
                أو التسجيل بالبريد
              </span>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-3 text-rose-400 text-sm text-center">
                  {error}
                </div>
              )}

              <Input
                type="text"
                placeholder="الاسم الكامل"
                value={formData.name}
                onValueChange={(v) => handleChange('name', v)}
                startContent={<User className="w-5 h-5 text-slate-400" />}
                isRequired
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Input
                type="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onValueChange={(v) => handleChange('email', v)}
                startContent={<Mail className="w-5 h-5 text-slate-400" />}
                isRequired
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Input
                type="tel"
                placeholder="رقم الهاتف (اختياري)"
                value={formData.phone}
                onValueChange={(v) => handleChange('phone', v)}
                startContent={<Phone className="w-5 h-5 text-slate-400" />}
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="كلمة المرور (8 أحرف على الأقل)"
                value={formData.password}
                onValueChange={(v) => handleChange('password', v)}
                startContent={<Lock className="w-5 h-5 text-slate-400" />}
                endContent={
                  <button type="button" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <EyeOff className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                    ) : (
                      <Eye className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                    )}
                  </button>
                }
                isRequired
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="تأكيد كلمة المرور"
                value={formData.confirmPassword}
                onValueChange={(v) => handleChange('confirmPassword', v)}
                startContent={<Lock className="w-5 h-5 text-slate-400" />}
                endContent={
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                    ) : (
                      <Eye className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                    )}
                  </button>
                }
                isRequired
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10",
                }}
              />

              <Checkbox
                isSelected={acceptTerms}
                onValueChange={setAcceptTerms}
                classNames={{
                  label: "text-slate-400 text-sm",
                }}
              >
                أوافق على{' '}
                <Link href="/terms" className="text-teal-400 hover:underline">
                  الشروط والأحكام
                </Link>
                {' '}و{' '}
                <Link href="/privacy" className="text-teal-400 hover:underline">
                  سياسة الخصوصية
                </Link>
              </Checkbox>

              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-shadow"
              >
                {!isLoading && <ArrowLeft className="w-5 h-5 ml-2" />}
                إنشاء الحساب
              </Button>
            </form>

            <Divider className="my-6 bg-white/10" />

            <div className="text-center">
              <p className="text-slate-400 text-sm">
                لديك حساب بالفعل؟{' '}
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
