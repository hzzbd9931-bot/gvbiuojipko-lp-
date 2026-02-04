'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Card, CardBody, CardHeader, Input, Button, Switch, Avatar, Divider, Select, SelectItem } from '@heroui/react';
import { Plus, User, Mail, Phone, Lock, Bell, Globe, Palette, Shield, CreditCard, LogOut, Camera, Save } from 'lucide-react';

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    phone: '',
    language: 'ar',
    theme: 'dark',
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
  });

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

  const handleSave = async () => {
    setIsLoading(true);
    // محاكاة الحفظ
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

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
              <Link href="/dashboard" className="text-slate-400 hover:text-teal-400 transition-colors">لوحة التحكم</Link>
              <Link href="/pro" className="text-slate-400 hover:text-teal-400 transition-colors">البحث</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">الإعدادات</h1>
            <p className="text-slate-400">إدارة حسابك وتفضيلاتك</p>
          </div>

          <div className="space-y-6">
            {/* Profile Settings */}
            <Card className="bg-white/5 border border-white/10">
              <CardHeader className="pb-0">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-400" />
                  معلومات الحساب
                </h2>
              </CardHeader>
              <CardBody className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar
                      src={session.user?.image || undefined}
                      name={session.user?.name || 'مستخدم'}
                      className="w-20 h-20"
                    />
                    <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{session.user?.name || 'مستخدم'}</p>
                    <p className="text-slate-400 text-sm">{session.user?.email}</p>
                  </div>
                </div>

                <Divider className="bg-white/10" />

                {/* Form */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="الاسم الكامل"
                    value={settings.name}
                    onValueChange={(v) => setSettings(s => ({ ...s, name: v }))}
                    startContent={<User className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      input: "text-white",
                      inputWrapper: "bg-white/5 border-white/10",
                    }}
                  />
                  <Input
                    placeholder="البريد الإلكتروني"
                    value={settings.email}
                    onValueChange={(v) => setSettings(s => ({ ...s, email: v }))}
                    startContent={<Mail className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      input: "text-white",
                      inputWrapper: "bg-white/5 border-white/10",
                    }}
                  />
                  <Input
                    placeholder="رقم الهاتف"
                    value={settings.phone}
                    onValueChange={(v) => setSettings(s => ({ ...s, phone: v }))}
                    startContent={<Phone className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      input: "text-white",
                      inputWrapper: "bg-white/5 border-white/10",
                    }}
                  />
                </div>
              </CardBody>
            </Card>

            {/* Preferences */}
            <Card className="bg-white/5 border border-white/10">
              <CardHeader className="pb-0">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Palette className="w-5 h-5 text-teal-400" />
                  التفضيلات
                </h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Select
                    label="اللغة"
                    selectedKeys={[settings.language]}
                    onSelectionChange={(keys) => setSettings(s => ({ ...s, language: Array.from(keys)[0] as string }))}
                    startContent={<Globe className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      trigger: "bg-white/5 border-white/10",
                      value: "text-white",
                    }}
                  >
                    <SelectItem key="ar">العربية</SelectItem>
                    <SelectItem key="en">English</SelectItem>
                  </Select>
                  <Select
                    label="المظهر"
                    selectedKeys={[settings.theme]}
                    onSelectionChange={(keys) => setSettings(s => ({ ...s, theme: Array.from(keys)[0] as string }))}
                    startContent={<Palette className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      trigger: "bg-white/5 border-white/10",
                      value: "text-white",
                    }}
                  >
                    <SelectItem key="dark">داكن</SelectItem>
                    <SelectItem key="light">فاتح</SelectItem>
                    <SelectItem key="system">تلقائي</SelectItem>
                  </Select>
                </div>
              </CardBody>
            </Card>

            {/* Notifications */}
            <Card className="bg-white/5 border border-white/10">
              <CardHeader className="pb-0">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Bell className="w-5 h-5 text-teal-400" />
                  الإشعارات
                </h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-white">إشعارات البريد الإلكتروني</p>
                    <p className="text-slate-400 text-sm">تلقي إشعارات عبر البريد</p>
                  </div>
                  <Switch
                    isSelected={settings.emailNotifications}
                    onValueChange={(v) => setSettings(s => ({ ...s, emailNotifications: v }))}
                    classNames={{
                      wrapper: "group-data-[selected=true]:bg-teal-500",
                    }}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-white">إشعارات الرسائل النصية</p>
                    <p className="text-slate-400 text-sm">تلقي إشعارات عبر SMS</p>
                  </div>
                  <Switch
                    isSelected={settings.smsNotifications}
                    onValueChange={(v) => setSettings(s => ({ ...s, smsNotifications: v }))}
                    classNames={{
                      wrapper: "group-data-[selected=true]:bg-teal-500",
                    }}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-white">رسائل تسويقية</p>
                    <p className="text-slate-400 text-sm">تلقي عروض وأخبار</p>
                  </div>
                  <Switch
                    isSelected={settings.marketingEmails}
                    onValueChange={(v) => setSettings(s => ({ ...s, marketingEmails: v }))}
                    classNames={{
                      wrapper: "group-data-[selected=true]:bg-teal-500",
                    }}
                  />
                </div>
              </CardBody>
            </Card>

            {/* Security */}
            <Card className="bg-white/5 border border-white/10">
              <CardHeader className="pb-0">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Shield className="w-5 h-5 text-teal-400" />
                  الأمان
                </h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <Button
                  variant="flat"
                  className="w-full justify-start bg-white/5"
                  startContent={<Lock className="w-4 h-4" />}
                >
                  تغيير كلمة المرور
                </Button>
                <Button
                  variant="flat"
                  className="w-full justify-start bg-white/5"
                  startContent={<Shield className="w-4 h-4" />}
                >
                  المصادقة الثنائية
                </Button>
              </CardBody>
            </Card>

            {/* Subscription */}
            <Card className="bg-white/5 border border-white/10">
              <CardHeader className="pb-0">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-teal-400" />
                  الاشتراك
                </h2>
              </CardHeader>
              <CardBody>
                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border border-teal-500/30">
                  <div>
                    <p className="font-bold text-white">الخطة الحالية: {session.user?.plan || 'مجاني'}</p>
                    <p className="text-slate-400 text-sm">
                      {session.user?.plan === 'PRO' ? 'وصول كامل للميزات' : 'ميزات محدودة'}
                    </p>
                  </div>
                  <Button
                    as={Link}
                    href="/pricing"
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                  >
                    {session.user?.plan === 'PRO' ? 'إدارة الاشتراك' : 'ترقية'}
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onPress={handleSave}
                isLoading={isLoading}
                className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold"
                startContent={!isLoading && <Save className="w-4 h-4" />}
              >
                حفظ التغييرات
              </Button>
              <Button
                onPress={() => signOut()}
                variant="flat"
                className="bg-rose-500/20 text-rose-400 border border-rose-500/30"
                startContent={<LogOut className="w-4 h-4" />}
              >
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
