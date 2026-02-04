'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { 
  Menu, X, Crown, LogIn, UserPlus, Home, Sparkles, CreditCard,
  User, Settings, LogOut, LayoutDashboard, FileText
} from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/pro', label: 'PRO', icon: Sparkles },
    { href: '/pricing', label: 'الأسعار', icon: CreditCard },
    { href: '/about', label: 'من نحن', icon: FileText },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-gray-800/50 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 p-1 shadow-lg shadow-teal-500/50"
            >
              <div className="w-full h-full rounded-xl bg-[#0a0a0f] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-teal-400" />
              </div>
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black bg-gradient-to-r from-white to-teal-400 bg-clip-text text-transparent">
                منصة الأبحاث الطبية
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={pathname === link.href ? 'flat' : 'light'}
                  className={`font-semibold ${
                    pathname === link.href
                      ? 'bg-teal-500/20 text-teal-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  startContent={<link.icon className="w-4 h-4" />}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {session ? (
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Button
                    variant="flat"
                    className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 hover:border-teal-500/50"
                  >
                    <Avatar
                      src={session.user?.image || ''}
                      name={session.user?.name || 'User'}
                      size="sm"
                      className="w-7 h-7"
                    />
                    <span className="font-semibold text-white">{session.user?.name}</span>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="User Actions" className="w-56">
                  <DropdownItem
                    key="dashboard"
                    startContent={<LayoutDashboard className="w-4 h-4" />}
                    as={Link}
                    href="/dashboard"
                  >
                    لوحة التحكم
                  </DropdownItem>
                  <DropdownItem
                    key="pro"
                    startContent={<Crown className="w-4 h-4 text-teal-400" />}
                    as={Link}
                    href="/pro"
                  >
                    مساحة PRO
                  </DropdownItem>
                  <DropdownItem
                    key="settings"
                    startContent={<Settings className="w-4 h-4" />}
                    as={Link}
                    href="/dashboard/settings"
                  >
                    الإعدادات
                  </DropdownItem>
                  <DropdownItem
                    key="logout"
                    color="danger"
                    startContent={<LogOut className="w-4 h-4" />}
                    onPress={() => signOut({ callbackUrl: '/' })}
                  >
                    تسجيل الخروج
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    variant="flat"
                    className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 text-white font-semibold hover:border-teal-500/50"
                    startContent={<LogIn className="w-4 h-4" />}
                  >
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    className="bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 text-white font-bold hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                    startContent={<UserPlus className="w-4 h-4" />}
                  >
                    حساب جديد
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-gray-900/80 backdrop-blur-xl border border-gray-800 flex items-center justify-center hover:border-teal-500/50 transition-all"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0a0f]/98 backdrop-blur-xl border-t border-gray-800/50"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                  <Button
                    fullWidth
                    variant={pathname === link.href ? 'flat' : 'light'}
                    className={`justify-start font-semibold ${
                      pathname === link.href
                        ? 'bg-teal-500/20 text-teal-400'
                        : 'text-gray-400'
                    }`}
                    startContent={<link.icon className="w-4 h-4" />}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}

              <div className="pt-4 mt-4 border-t border-gray-800 space-y-3">
                {session ? (
                  <>
                    <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                      <Button
                        fullWidth
                        variant="flat"
                        className="justify-start bg-gray-900/80 text-white font-semibold"
                        startContent={<LayoutDashboard className="w-4 h-4" />}
                      >
                        لوحة التحكم
                      </Button>
                    </Link>
                    <Link href="/pro" onClick={() => setIsOpen(false)}>
                      <Button
                        fullWidth
                        variant="flat"
                        className="justify-start bg-teal-500/20 text-teal-400 font-semibold"
                        startContent={<Crown className="w-4 h-4" />}
                      >
                        مساحة PRO
                      </Button>
                    </Link>
                    <Button
                      fullWidth
                      color="danger"
                      variant="flat"
                      className="justify-start font-semibold"
                      startContent={<LogOut className="w-4 h-4" />}
                      onPress={() => {
                        setIsOpen(false);
                        signOut({ callbackUrl: '/' });
                      }}
                    >
                      تسجيل الخروج
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      <Button
                        fullWidth
                        variant="flat"
                        className="justify-start bg-gray-900/80 text-white font-semibold"
                        startContent={<LogIn className="w-4 h-4" />}
                      >
                        تسجيل الدخول
                      </Button>
                    </Link>
                    <Link href="/register" onClick={() => setIsOpen(false)}>
                      <Button
                        fullWidth
                        className="justify-start bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 text-white font-bold"
                        startContent={<UserPlus className="w-4 h-4" />}
                      >
                        حساب جديد
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
