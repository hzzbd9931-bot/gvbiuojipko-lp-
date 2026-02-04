'use client';

import Link from 'next/link';
import { Card, CardBody, Divider } from '@heroui/react';
import { Plus, Shield, Eye, Lock, Database, UserCheck, Bell, FileText, Globe, Mail } from 'lucide-react';

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: 'البيانات التي نجمعها',
      content: [
        'المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف عند التسجيل.',
        'بيانات الاستخدام: سجل الأبحاث، التفضيلات، وقت الاستخدام.',
        'معلومات الدفع: يتم معالجتها بواسطة مزودي الدفع الآمنين ولا نحتفظ ببيانات البطاقة.',
        'البيانات التقنية: عنوان IP، نوع المتصفح، الجهاز المستخدم.',
      ],
    },
    {
      icon: Eye,
      title: 'كيف نستخدم بياناتك',
      content: [
        'تقديم خدمات البحث الطبي وتحسينها.',
        'إدارة حسابك والاشتراكات.',
        'إرسال إشعارات مهمة حول الخدمة.',
        'تحليل أنماط الاستخدام لتحسين المنصة.',
        'الامتثال للمتطلبات القانونية.',
      ],
    },
    {
      icon: Shield,
      title: 'حماية البيانات',
      content: [
        'تشفير جميع البيانات أثناء النقل باستخدام TLS/SSL.',
        'تشفير البيانات المخزنة باستخدام أحدث معايير التشفير.',
        'حماية متعددة الطبقات ضد الاختراق.',
        'مراجعات أمنية دورية واختبارات اختراق.',
        'الوصول المقيد للبيانات فقط للموظفين المصرح لهم.',
      ],
    },
    {
      icon: UserCheck,
      title: 'حقوقك',
      content: [
        'الوصول: يمكنك طلب نسخة من بياناتك في أي وقت.',
        'التصحيح: يمكنك تحديث معلوماتك الشخصية.',
        'الحذف: يمكنك طلب حذف حسابك وبياناتك.',
        'النقل: يمكنك طلب نقل بياناتك لخدمة أخرى.',
        'الاعتراض: يمكنك الاعتراض على بعض أنواع المعالجة.',
      ],
    },
    {
      icon: Globe,
      title: 'مشاركة البيانات',
      content: [
        'لا نبيع بياناتك الشخصية أبداً.',
        'نشارك البيانات فقط مع مزودي الخدمات الضروريين (الدفع، البريد).',
        'قد نشارك بيانات مجمعة وغير محددة الهوية لأغراض البحث.',
        'نلتزم بطلبات الجهات القانونية المختصة عند الضرورة.',
      ],
    },
    {
      icon: Bell,
      title: 'ملفات تعريف الارتباط',
      content: [
        'نستخدم ملفات تعريف الارتباط الضرورية لتشغيل الموقع.',
        'ملفات تعريف الارتباط للتحليلات تساعدنا على فهم الاستخدام.',
        'يمكنك التحكم في إعدادات ملفات تعريف الارتباط من متصفحك.',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-[80px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <h1 className="text-xl font-black">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-sm font-bold mr-2">PRO</span>
              </h1>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-500/30">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">سياسة الخصوصية</h1>
            <p className="text-slate-400 text-lg">
              نلتزم بحماية خصوصيتك وبياناتك الشخصية
            </p>
            <p className="text-slate-500 text-sm mt-2">
              آخر تحديث: {new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 mb-8">
            <CardBody className="p-6">
              <p className="text-slate-300 leading-relaxed">
                في MedResearch PRO، نأخذ خصوصيتك على محمل الجد. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدام منصتنا. باستخدامك للمنصة، فإنك توافق على الممارسات الموضحة في هذه السياسة.
              </p>
            </CardBody>
          </Card>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-xl border border-white/10">
                <CardBody className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <section.icon className="w-6 h-6 text-teal-400" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-white mb-4">{section.title}</h2>
                      <ul className="space-y-2">
                        {section.content.map((item, i) => (
                          <li key={i} className="text-slate-400 flex items-start gap-2">
                            <span className="text-teal-400 mt-1.5">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Contact */}
          <Card className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border border-teal-500/20 mt-8">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">أسئلة حول الخصوصية؟</h3>
                  <p className="text-slate-400">
                    تواصل معنا على{' '}
                    <a href="mailto:privacy@medresearch.pro" className="text-teal-400 hover:underline">
                      privacy@medresearch.pro
                    </a>
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">© 2026 MedResearch PRO. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
