'use client';

import Link from 'next/link';
import { Card, CardBody } from '@heroui/react';
import { Plus, FileText, CheckCircle, AlertTriangle, XCircle, Clock, CreditCard, Shield, Scale, Mail } from 'lucide-react';

export default function TermsPage() {
  const sections = [
    {
      icon: CheckCircle,
      title: 'قبول الشروط',
      content: `باستخدامك لمنصة MedResearch PRO، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام المنصة. نحتفظ بالحق في تعديل هذه الشروط في أي وقت، وسيتم إعلامك بالتغييرات الجوهرية.`,
    },
    {
      icon: FileText,
      title: 'وصف الخدمة',
      content: `MedResearch PRO هي منصة تستخدم الذكاء الاصطناعي لمساعدة الباحثين والأطباء في إنشاء أبحاث طبية. المعلومات المقدمة هي للأغراض التعليمية والبحثية فقط ولا تشكل نصيحة طبية متخصصة. يجب دائماً استشارة طبيب مختص للحالات الطبية الفعلية.`,
    },
    {
      icon: Shield,
      title: 'حسابات المستخدمين',
      content: `أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور. يجب أن تكون المعلومات المقدمة عند التسجيل دقيقة وكاملة. لا يُسمح بمشاركة الحساب مع الآخرين. نحتفظ بالحق في تعليق أو إنهاء الحسابات التي تنتهك هذه الشروط.`,
    },
    {
      icon: CreditCard,
      title: 'الاشتراكات والدفع',
      content: `تتوفر خطط اشتراك مختلفة بمميزات متنوعة. الأسعار قابلة للتغيير مع إشعار مسبق. تتجدد الاشتراكات تلقائياً ما لم يتم إلغاؤها. يمكنك إلغاء اشتراكك في أي وقت، وسيظل نشطاً حتى نهاية الفترة المدفوعة.`,
    },
    {
      icon: AlertTriangle,
      title: 'إخلاء المسؤولية الطبية',
      content: `المحتوى المُنشأ عبر MedResearch PRO هو للأغراض التعليمية والبحثية فقط. لا يُعد بديلاً عن الرأي الطبي المتخصص أو التشخيص أو العلاج. لا تتجاهل النصيحة الطبية المتخصصة بسبب معلومات قرأتها على المنصة. في حالات الطوارئ الطبية، اتصل بالإسعاف فوراً.`,
    },
    {
      icon: Scale,
      title: 'الملكية الفكرية',
      content: `جميع حقوق الملكية الفكرية للمنصة محفوظة لـ MedResearch PRO. يُمنح المستخدمون ترخيصاً محدوداً لاستخدام الأبحاث المُنشأة لأغراضهم الشخصية والمهنية. لا يجوز إعادة بيع المحتوى المُنشأ أو توزيعه تجارياً دون إذن.`,
    },
    {
      icon: XCircle,
      title: 'السلوك المحظور',
      content: `يُحظر استخدام المنصة لإنشاء محتوى مضلل أو ضار. لا يجوز محاولة اختراق أو تعطيل المنصة. يُمنع استخدام المنصة لأي نشاط غير قانوني. لا يجوز انتحال صفة شخص آخر أو مؤسسة.`,
    },
    {
      icon: Clock,
      title: 'التعديلات والإنهاء',
      content: `نحتفظ بالحق في تعديل أو إيقاف الخدمة في أي وقت. سيتم إعلام المستخدمين بالتغييرات الجوهرية قبل تنفيذها. في حالة إنهاء الخدمة، سيتم استرداد المبالغ المدفوعة عن الفترات غير المستخدمة.`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[80px]" />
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
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/30">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">الشروط والأحكام</h1>
            <p className="text-slate-400 text-lg">
              يرجى قراءة هذه الشروط بعناية قبل استخدام المنصة
            </p>
            <p className="text-slate-500 text-sm mt-2">
              آخر تحديث: {new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-xl border border-white/10">
                <CardBody className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <section.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-white mb-3">{section.title}</h2>
                      <p className="text-slate-400 leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Contact */}
          <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 mt-8">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">أسئلة حول الشروط؟</h3>
                  <p className="text-slate-400">
                    تواصل معنا على{' '}
                    <a href="mailto:legal@medresearch.pro" className="text-purple-400 hover:underline">
                      legal@medresearch.pro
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
