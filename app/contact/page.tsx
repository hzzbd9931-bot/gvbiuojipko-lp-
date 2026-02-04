'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
} from '@heroui/react';
import {
  Plus,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  CheckCircle,
  User,
  HelpCircle,
  Bug,
  Lightbulb,
} from 'lucide-react';

const subjects = [
  { key: 'general', label: 'استفسار عام', icon: <HelpCircle className="w-4 h-4" /> },
  { key: 'support', label: 'دعم فني', icon: <MessageSquare className="w-4 h-4" /> },
  { key: 'bug', label: 'الإبلاغ عن مشكلة', icon: <Bug className="w-4 h-4" /> },
  { key: 'suggestion', label: 'اقتراح أو فكرة', icon: <Lightbulb className="w-4 h-4" /> },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // محاكاة إرسال الرسالة
    setTimeout(() => {
      setSuccess(true);
      setIsLoading(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'البريد الإلكتروني',
      value: 'support@medresearch.pro',
      link: 'mailto:support@medresearch.pro',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'الهاتف',
      value: '+966 11 XXX XXXX',
      link: 'tel:+96611XXXXXXX',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'العنوان',
      value: 'الرياض، المملكة العربية السعودية',
      link: '#',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'ساعات العمل',
      value: 'الأحد - الخميس: 9 ص - 5 م',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        <div 
          className="absolute top-[10%] left-[15%] w-[400px] h-[400px] rounded-full"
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

      {/* Header */}
      <header className="relative z-50 bg-black/30 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 flex items-center justify-center">
                  <Plus className="w-7 h-7 text-white" strokeWidth={3} />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-black">
                  <span className="text-white">Med</span>
                  <span className="text-teal-400">Research</span>
                  <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-sm font-bold mr-2">PRO</span>
                </h1>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-slate-400 hover:text-teal-400 transition-colors">الرئيسية</Link>
              <Link href="/about" className="text-slate-400 hover:text-teal-400 transition-colors">من نحن</Link>
              <Link href="/contact" className="text-teal-400 font-semibold">تواصل معنا</Link>
            </nav>

            <div className="flex items-center gap-3">
              <Button as={Link} href="/login" variant="light" className="text-slate-400 hover:text-white">
                تسجيل الدخول
              </Button>
              <Button as={Link} href="/register" className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold">
                إنشاء حساب
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-white">تواصل</span>
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"> معنا</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              نحن هنا لمساعدتك. لا تتردد في التواصل معنا لأي استفسار أو اقتراح
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {success ? (
                <Card className="bg-white/5 backdrop-blur-2xl border border-white/10">
                  <CardBody className="p-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">تم إرسال رسالتك بنجاح!</h2>
                    <p className="text-slate-400 mb-6">سنرد عليك في أقرب وقت ممكن</p>
                    <Button
                      onPress={() => {
                        setSuccess(false);
                        setFormData({ name: '', email: '', subject: 'general', message: '' });
                      }}
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold"
                    >
                      إرسال رسالة أخرى
                    </Button>
                  </CardBody>
                </Card>
              ) : (
                <Card className="bg-white/5 backdrop-blur-2xl border border-white/10">
                  <CardHeader className="px-6 pt-6 pb-0">
                    <h2 className="text-xl font-bold text-white">أرسل لنا رسالة</h2>
                  </CardHeader>
                  <CardBody className="px-6 py-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <Input
                          type="text"
                          label="الاسم الكامل"
                          placeholder="أدخل اسمك"
                          value={formData.name}
                          onValueChange={(v) => handleChange('name', v)}
                          startContent={<User className="w-5 h-5 text-slate-400" />}
                          isRequired
                          classNames={{
                            input: "text-white",
                            label: "text-slate-400",
                            inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10",
                          }}
                        />

                        <Input
                          type="email"
                          label="البريد الإلكتروني"
                          placeholder="example@email.com"
                          value={formData.email}
                          onValueChange={(v) => handleChange('email', v)}
                          startContent={<Mail className="w-5 h-5 text-slate-400" />}
                          isRequired
                          classNames={{
                            input: "text-white",
                            label: "text-slate-400",
                            inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10",
                          }}
                        />
                      </div>

                      <Select
                        label="موضوع الرسالة"
                        placeholder="اختر الموضوع"
                        selectedKeys={[formData.subject]}
                        onSelectionChange={(keys) => handleChange('subject', Array.from(keys)[0] as string)}
                        classNames={{
                          trigger: "bg-white/5 border-white/10 hover:bg-white/10 data-[hover=true]:bg-white/10",
                          label: "text-slate-400",
                          value: "text-white",
                        }}
                      >
                        {subjects.map((subject) => (
                          <SelectItem key={subject.key} startContent={subject.icon}>
                            {subject.label}
                          </SelectItem>
                        ))}
                      </Select>

                      <Textarea
                        label="رسالتك"
                        placeholder="اكتب رسالتك هنا..."
                        value={formData.message}
                        onValueChange={(v) => handleChange('message', v)}
                        minRows={5}
                        isRequired
                        classNames={{
                          input: "text-white",
                          label: "text-slate-400",
                          inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10",
                        }}
                      />

                      <Button
                        type="submit"
                        isLoading={isLoading}
                        className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-6 shadow-lg shadow-teal-500/30"
                      >
                        {!isLoading && <Send className="w-5 h-5 ml-2" />}
                        إرسال الرسالة
                      </Button>
                    </form>
                  </CardBody>
                </Card>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-white/5 backdrop-blur-2xl border border-white/10">
                <CardHeader className="px-6 pt-6 pb-0">
                  <h2 className="text-xl font-bold text-white">معلومات التواصل</h2>
                </CardHeader>
                <CardBody className="px-6 py-6 space-y-6">
                  {contactInfo.map((info, i) => (
                    <a
                      key={i}
                      href={info.link}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 group-hover:bg-teal-500/20 transition-colors shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="text-sm text-slate-400 mb-1">{info.title}</h3>
                        <p className="text-white group-hover:text-teal-400 transition-colors">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </CardBody>
              </Card>

              {/* FAQ Teaser */}
              <Card className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 backdrop-blur-2xl border border-teal-500/20">
                <CardBody className="p-6 text-center">
                  <HelpCircle className="w-10 h-10 text-teal-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">لديك سؤال؟</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    تفقد الأسئلة الشائعة قبل التواصل معنا
                  </p>
                  <Button
                    variant="bordered"
                    className="border-teal-500/50 text-teal-400 hover:bg-teal-500/10"
                  >
                    الأسئلة الشائعة
                  </Button>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2026 MedResearch PRO. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
