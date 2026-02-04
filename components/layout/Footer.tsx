'use client';

import Link from 'next/link';
import { Plus, Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <h1 className="text-xl font-black tracking-tight">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-sm font-bold mr-2">PRO</span>
              </h1>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              منصة رائدة تستخدم الذكاء الاصطناعي لمساعدة الباحثين والأطباء في إنشاء أبحاث طبية علمية عالية الجودة باللغة العربية.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="text-slate-400 text-sm">صُنع بعناية للمجتمع الطبي العربي</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/pro" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  البحث الطبي
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  الأسعار
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">القانونية</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                  سياسة الاسترداد
                </Link>
              </li>
            </ul>
            
            <h3 className="text-white font-semibold mb-4 mt-6">تواصل معنا</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Mail className="w-4 h-4" />
                support@medresearch.pro
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Phone className="w-4 h-4" />
                +966 50 000 0000
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} MedResearch PRO. جميع الحقوق محفوظة.
            </p>
            <p className="text-slate-500 text-xs text-center">
              ⚠️ المعلومات المقدمة للأغراض التعليمية والبحثية فقط ولا تغني عن استشارة الطبيب المختص
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
