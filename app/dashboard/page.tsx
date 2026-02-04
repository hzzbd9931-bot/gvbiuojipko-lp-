'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Card, CardBody, Button, Progress } from '@heroui/react';
import { 
  Plus, FileText, Clock, Crown, TrendingUp, Search, 
  Settings, History, CreditCard, ChevronLeft, Sparkles 
} from 'lucide-react';
import { StatsCard, UpgradeBanner } from '@/components';

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (!session) {
    redirect('/login');
  }

  const isPro = session.user?.plan === 'PRO' || session.user?.plan === 'ENTERPRISE';

  // بيانات وهمية للعرض
  const stats = {
    totalResearches: 24,
    thisMonth: 12,
    savedTime: '48 ساعة',
    remainingToday: isPro ? '∞' : '2',
  };

  const recentResearches = [
    { id: '1', title: 'تأثير الميتفورمين على مرضى السكري', specialty: 'الغدد الصماء', date: '2026-01-22' },
    { id: '2', title: 'علاج ارتفاع ضغط الدم عند كبار السن', specialty: 'أمراض القلب', date: '2026-01-21' },
    { id: '3', title: 'التهاب المفاصل الروماتويدي', specialty: 'الروماتيزم', date: '2026-01-20' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <h1 className="text-xl font-black">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
              </h1>
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/pro" className="text-slate-400 hover:text-teal-400 transition-colors">البحث</Link>
              <Link href="/dashboard/history" className="text-slate-400 hover:text-teal-400 transition-colors">السجل</Link>
              <Link href="/dashboard/settings" className="text-slate-400 hover:text-teal-400 transition-colors">الإعدادات</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              مرحباً {session.user?.name || 'بك'}! 👋
            </h1>
            <p className="text-slate-400">هذه لوحة التحكم الخاصة بك</p>
          </div>

          {/* Plan Banner */}
          <div className="mb-8">
            <UpgradeBanner 
              currentPlan={(session.user?.plan as 'FREE' | 'PRO' | 'ENTERPRISE') || 'FREE'} 
              planExpiresAt={session.user?.planExpiresAt as Date | null}
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="إجمالي الأبحاث"
              value={stats.totalResearches}
              icon={FileText}
              color="teal"
            />
            <StatsCard
              title="هذا الشهر"
              value={stats.thisMonth}
              icon={TrendingUp}
              trend={{ value: 20, isPositive: true }}
              color="blue"
            />
            <StatsCard
              title="الوقت الموفر"
              value={stats.savedTime}
              icon={Clock}
              color="purple"
            />
            <StatsCard
              title="المتبقي اليوم"
              value={stats.remainingToday}
              icon={Search}
              color={isPro ? 'amber' : 'rose'}
            />
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Recent Researches */}
            <div className="lg:col-span-2">
              <Card className="bg-white/5 border border-white/10">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <History className="w-5 h-5 text-teal-400" />
                      أحدث الأبحاث
                    </h2>
                    <Button 
                      as={Link} 
                      href="/dashboard/history" 
                      variant="flat" 
                      size="sm"
                      className="bg-white/5"
                    >
                      عرض الكل
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {recentResearches.map((research) => (
                      <div 
                        key={research.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-teal-500/30 transition-all cursor-pointer"
                      >
                        <h3 className="font-semibold text-white mb-2">{research.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="px-2 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs">
                            {research.specialty}
                          </span>
                          <span>{new Date(research.date).toLocaleDateString('ar-SA')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              {/* New Research */}
              <Card className="bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-teal-500/30">
                <CardBody className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/30">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-white mb-2">بحث جديد</h3>
                    <p className="text-slate-400 text-sm mb-4">ابدأ بحثاً طبياً جديداً باستخدام الذكاء الاصطناعي</p>
                    <Button 
                      as={Link}
                      href="/pro"
                      className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold"
                    >
                      ابدأ الآن
                    </Button>
                  </div>
                </CardBody>
              </Card>

              {/* Quick Links */}
              <Card className="bg-white/5 border border-white/10">
                <CardBody className="p-4">
                  <h3 className="font-bold mb-4">روابط سريعة</h3>
                  <div className="space-y-2">
                    <Link 
                      href="/dashboard/history"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <History className="w-5 h-5 text-slate-400" />
                      <span>سجل الأبحاث</span>
                    </Link>
                    <Link 
                      href="/dashboard/settings"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <Settings className="w-5 h-5 text-slate-400" />
                      <span>الإعدادات</span>
                    </Link>
                    <Link 
                      href="/dashboard/payments"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <CreditCard className="w-5 h-5 text-slate-400" />
                      <span>سجل المدفوعات</span>
                    </Link>
                    <Link 
                      href="/pricing"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <Crown className="w-5 h-5 text-slate-400" />
                      <span>ترقية الاشتراك</span>
                    </Link>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
