import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// دمج الأصناف مع Tailwind
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// تنسيق التاريخ بالعربية
export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions) {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  };
  return new Intl.DateTimeFormat('ar-SA', defaultOptions).format(new Date(date));
}

// تنسيق الأرقام بالعربية
export function formatNumber(num: number) {
  return new Intl.NumberFormat('ar-SA').format(num);
}

// تنسيق المبلغ المالي
export function formatCurrency(amount: number, currency = 'SAR') {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency,
  }).format(amount);
}

// التحقق من صحة البريد الإلكتروني
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// التحقق من صحة رقم الهاتف السعودي
export function isValidSaudiPhone(phone: string): boolean {
  // يقبل الأرقام التي تبدأ بـ 05 أو +9665 أو 9665
  const phoneRegex = /^(05|5|\+9665|009665|9665)\d{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

// تنسيق رقم الهاتف
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('966')) {
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  if (cleaned.startsWith('05') || cleaned.startsWith('5')) {
    const num = cleaned.startsWith('0') ? cleaned.slice(1) : cleaned;
    return `+966 ${num.slice(0, 2)} ${num.slice(2, 5)} ${num.slice(5)}`;
  }
  return phone;
}

// تقصير النص
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

// توليد رمز عشوائي
export function generateCode(length = 6): string {
  return Math.random().toString().slice(2, 2 + length);
}

// الانتظار لمدة معينة
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// التحقق من انتهاء صلاحية التاريخ
export function isExpired(date: Date | string | null): boolean {
  if (!date) return true;
  return new Date(date) < new Date();
}

// حساب الفرق بالأيام
export function daysBetween(date1: Date, date2: Date = new Date()): number {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// التحقق من قوة كلمة المرور
export function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  let score = 0;
  
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) return { score, label: 'ضعيفة', color: 'bg-rose-500' };
  if (score <= 4) return { score, label: 'متوسطة', color: 'bg-amber-500' };
  return { score, label: 'قوية', color: 'bg-emerald-500' };
}

// تحويل الحجم إلى نص مقروء
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 بايت';
  const k = 1024;
  const sizes = ['بايت', 'كيلوبايت', 'ميجابايت', 'جيجابايت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// إنشاء slug من النص العربي
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, '-')
    .replace(/[^\w\u0621-\u064A-]+/g, '')
    .replace(/--+/g, '-');
}
