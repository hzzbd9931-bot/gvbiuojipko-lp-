'use client';

import Link from 'next/link';
import {
  Card,
  CardBody,
  Button,
  Divider,
} from '@heroui/react';
import {
  Plus,
  Target,
  Users,
  Award,
  Sparkles,
  Shield,
  Zap,
  Globe,
  Heart,
  BookOpen,
  GraduationCap,
  Microscope,
  Brain,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { value: '100K+', label: 'بحث مُنشأ', icon: <BookOpen className="w-6 h-6" /> },
    { value: '50K+', label: 'مستخدم نشط', icon: <Users className="w-6 h-6" /> },
    { value: '99.9%', label: 'دقة علمية', icon: <Target className="w-6 h-6" /> },
    { value: '24/7', label: 'دعم فني', icon: <Zap className="w-6 h-6" /> },
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'الدقة العلمية',
      description: 'نلتزم بأعلى معايير الدقة العلمية في جميع الأبحاث المُنشأة',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'خدمة المجتمع الطبي',
      description: 'هدفنا دعم الباحثين والأطباء في رحلتهم العلمية',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'الابتكار المستمر',
      description: 'نسعى دائماً لتطوير تقنياتنا وتحسين خدماتنا',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'الوصول العالمي',
      description: 'ندعم عدة لغات لخدمة الباحثين حول العالم',
    },
  ];

  const team = [
    { name: 'د. أحمد الفيصل', role: 'المؤسس والرئيس التنفيذي', specialty: 'طب باطني' },
    { name: 'د. سارة المحمود', role: 'مديرة البحث العلمي', specialty: 'أورام' },
    { name: 'م. خالد العتيبي', role: 'مدير التقنية', specialty: 'ذكاء اصطناعي' },
    { name: 'د. نورة القحطاني', role: 'رئيسة المحتوى الطبي', specialty: 'طب أسرة' },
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
              <Link href="/about" className="text-teal-400 font-semibold">من نحن</Link>
              <Link href="/contact" className="text-slate-400 hover:text-teal-400 transition-colors">تواصل معنا</Link>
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

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-2 mb-6">
            <Microscope className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-medium">منذ 2024</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            <span className="text-white">نحن نبني مستقبل</span>
            <br />
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              البحث العلمي الطبي
            </span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            MedResearch PRO هي منصة رائدة تستخدم أحدث تقنيات الذكاء الاصطناعي 
            لمساعدة الباحثين والأطباء في إنشاء أبحاث طبية علمية عالية الجودة
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Card key={i} className="bg-white/5 backdrop-blur-xl border border-white/10">
                <CardBody className="text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-teal-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-4 text-teal-400">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">رسالتنا</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                نؤمن بأن البحث العلمي الطبي يجب أن يكون متاحاً للجميع. 
                هدفنا هو توفير أدوات متقدمة تساعد الباحثين والأطباء 
                على إنتاج أبحاث علمية عالية الجودة بسهولة وسرعة.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                من خلال دمج الذكاء الاصطناعي مع الخبرة الطبية، 
                نسعى لتسريع عجلة الاكتشافات الطبية وتحسين 
                الرعاية الصحية للجميع.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-3xl blur-2xl" />
              <Card className="relative bg-white/5 backdrop-blur-xl border border-white/10">
                <CardBody className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center">
                      <Brain className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">ذكاء اصطناعي متقدم</h3>
                      <p className="text-slate-400">نماذج مدربة على ملايين الأبحاث</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {['دقة علمية عالية', 'دعم متعدد اللغات', 'تحديثات مستمرة', 'أمان وخصوصية'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-teal-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative z-10 py-20 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">قيمنا</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              نلتزم بمجموعة من القيم التي توجه عملنا وتحدد هويتنا
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Card key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-teal-500/50 transition-colors group">
                <CardBody className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-teal-500/10 to-emerald-500/10 flex items-center justify-center mx-auto mb-4 text-teal-400 group-hover:from-teal-500/20 group-hover:to-emerald-500/20 transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-slate-400 text-sm">{value.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">فريقنا</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              نخبة من الخبراء في مجالات الطب والتقنية
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <Card key={i} className="bg-white/5 backdrop-blur-xl border border-white/10">
                <CardBody className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-teal-400 text-sm mb-1">{member.role}</p>
                  <p className="text-slate-500 text-xs">{member.specialty}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 backdrop-blur-xl border border-teal-500/20">
            <CardBody className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                جاهز للبدء؟
              </h2>
              <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                انضم إلى آلاف الباحثين والأطباء الذين يستخدمون MedResearch PRO
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  as={Link}
                  href="/register"
                  size="lg"
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold px-8"
                >
                  <ArrowLeft className="w-5 h-5 ml-2" />
                  ابدأ مجاناً
                </Button>
                <Button
                  as={Link}
                  href="/contact"
                  size="lg"
                  variant="bordered"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  تواصل معنا
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2026 MedResearch PRO. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
