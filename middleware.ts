import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// الصفحات التي تتطلب تسجيل الدخول
const protectedRoutes = [
  '/dashboard',
  '/dashboard/history',
  '/dashboard/settings',
];

// الصفحات التي لا يجب الوصول إليها عند تسجيل الدخول
const authRoutes = [
  '/login',
  '/register',
  '/forgot-password',
];

// الصفحات التي تتطلب خطة PRO
const proRoutes = [
  '/api/generate', // مع بعض القيود
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // الحصول على التوكن
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isAuthenticated = !!token;
  const isPro = token?.plan === 'PRO' || token?.plan === 'ENTERPRISE';

  // التحقق من الصفحات المحمية
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  // إذا كانت صفحة محمية وغير مسجل الدخول
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // إذا كانت صفحة تسجيل دخول وهو مسجل بالفعل
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Rate Limiting للـ API
  if (pathname.startsWith('/api/generate')) {
    // إضافة headers للتحقق من حدود الاستخدام
    const response = NextResponse.next();
    response.headers.set('X-User-Plan', token?.plan as string || 'FREE');
    response.headers.set('X-User-ID', token?.id as string || '');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // الصفحات المحمية
    '/dashboard/:path*',
    // صفحات المصادقة
    '/login',
    '/register',
    '/forgot-password',
    // API routes
    '/api/generate/:path*',
    '/api/checkout/:path*',
  ],
};
