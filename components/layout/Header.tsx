'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { Plus, User, Settings, LogOut, Crown, History, LayoutDashboard } from 'lucide-react';

interface HeaderProps {
  variant?: 'default' | 'transparent';
}

export default function Header({ variant = 'default' }: HeaderProps) {
  const { data: session, status } = useSession();
  const isLoading = status === 'loading';

  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${
      variant === 'transparent' 
        ? 'bg-transparent border-transparent' 
        : 'bg-black/80 backdrop-blur-xl border-white/5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-shadow">
              <Plus className="w-5 h-5 text-white" strokeWidth={3} />
            </div>
            <div className="text-right">
              <h1 className="text-xl font-black tracking-tight">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-sm font-bold mr-2">PRO</span>
              </h1>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-slate-400 hover:text-teal-400 transition-colors">
              الرئيسية
            </Link>
            <Link href="/pro" className="text-slate-400 hover:text-teal-400 transition-colors">
              البحث الطبي
            </Link>
            <Link href="/pricing" className="text-slate-400 hover:text-teal-400 transition-colors">
              الأسعار
            </Link>
            <Link href="/about" className="text-slate-400 hover:text-teal-400 transition-colors">
              من نحن
            </Link>
            <Link href="/contact" className="text-slate-400 hover:text-teal-400 transition-colors">
              تواصل معنا
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            {isLoading ? (
              <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
            ) : session ? (
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <button className="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors">
                    <Avatar
                      src={session.user?.image || undefined}
                      name={session.user?.name || 'مستخدم'}
                      size="sm"
                      className="ring-2 ring-teal-500/50"
                    />
                    {session.user?.plan === 'PRO' && (
                      <Crown className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                </DropdownTrigger>
                <DropdownMenu aria-label="User menu" className="min-w-[200px]">
                  <DropdownItem key="profile" className="gap-2" textValue="profile">
                    <div className="flex flex-col">
                      <span className="font-semibold">{session.user?.name || 'مستخدم'}</span>
                      <span className="text-xs text-slate-400">{session.user?.email}</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem 
                    key="dashboard" 
                    as={Link} 
                    href="/dashboard"
                    startContent={<LayoutDashboard className="w-4 h-4" />}
                  >
                    لوحة التحكم
                  </DropdownItem>
                  <DropdownItem 
                    key="history" 
                    as={Link} 
                    href="/dashboard/history"
                    startContent={<History className="w-4 h-4" />}
                  >
                    سجل الأبحاث
                  </DropdownItem>
                  <DropdownItem 
                    key="settings" 
                    as={Link} 
                    href="/dashboard/settings"
                    startContent={<Settings className="w-4 h-4" />}
                  >
                    الإعدادات
                  </DropdownItem>
                  {session.user?.plan !== 'PRO' ? (
                    <DropdownItem 
                      key="upgrade" 
                      as={Link} 
                      href="/pricing"
                      startContent={<Crown className="w-4 h-4 text-amber-400" />}
                      className="text-amber-400"
                    >
                      ترقية للـ PRO
                    </DropdownItem>
                  ) : null}
                  <DropdownItem 
                    key="logout" 
                    color="danger"
                    startContent={<LogOut className="w-4 h-4" />}
                    onPress={() => signOut()}
                  >
                    تسجيل الخروج
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            ) : (
              <>
                <Button 
                  as={Link} 
                  href="/login" 
                  variant="flat" 
                  className="bg-white/5 text-slate-400 hover:text-teal-400 hover:bg-teal-500/10 border border-white/10"
                >
                  تسجيل الدخول
                </Button>
                <Button 
                  as={Link} 
                  href="/register" 
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold px-6 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-shadow"
                >
                  إنشاء حساب
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
