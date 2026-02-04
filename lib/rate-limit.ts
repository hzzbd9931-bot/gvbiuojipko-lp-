import { headers } from 'next/headers';
import prisma from './prisma';
import { usageLimits } from './constants';

interface RateLimitResult {
  success: boolean;
  remaining: number;
  limit: number;
  resetAt: Date;
}

// التحقق من حد الاستخدام اليومي
export async function checkDailyLimit(
  userId: string | null,
  plan: 'FREE' | 'PRO' | 'ENTERPRISE' = 'FREE'
): Promise<RateLimitResult> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const limit = usageLimits[plan].dailySearches;

  // للمستخدمين غير المسجلين، استخدم IP
  if (!userId) {
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
    
    // استخدم ذاكرة مؤقتة بسيطة أو Redis في الإنتاج
    // هنا نستخدم نهج بسيط
    return {
      success: true,
      remaining: limit,
      limit,
      resetAt: tomorrow,
    };
  }

  // للمستخدمين المسجلين
  let stats = await prisma.usageStats.findUnique({
    where: {
      userId_date: {
        userId,
        date: today,
      },
    },
  });

  if (!stats) {
    stats = await prisma.usageStats.create({
      data: {
        userId,
        date: today,
        searches: 0,
      },
    });
  }

  const remaining = Math.max(0, limit - stats.searches);

  return {
    success: remaining > 0 || limit === Infinity,
    remaining: limit === Infinity ? Infinity : remaining,
    limit: limit === Infinity ? Infinity : limit,
    resetAt: tomorrow,
  };
}

// تسجيل استخدام
export async function recordUsage(userId: string): Promise<void> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await prisma.usageStats.upsert({
    where: {
      userId_date: {
        userId,
        date: today,
      },
    },
    update: {
      searches: { increment: 1 },
    },
    create: {
      userId,
      date: today,
      searches: 1,
    },
  });
}

// الحصول على إحصائيات الاستخدام
export async function getUsageStats(userId: string, days: number = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  startDate.setHours(0, 0, 0, 0);

  const stats = await prisma.usageStats.findMany({
    where: {
      userId,
      date: { gte: startDate },
    },
    orderBy: { date: 'asc' },
  });

  const totalSearches = stats.reduce((sum: number, s: { searches: number }) => sum + s.searches, 0);
  const averageDaily = totalSearches / days;

  return {
    stats,
    totalSearches,
    averageDaily: Math.round(averageDaily * 10) / 10,
    days,
  };
}

// التحقق من صلاحية الخطة
export async function checkPlanAccess(
  userId: string,
  requiredPlan: 'FREE' | 'PRO' | 'ENTERPRISE'
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { plan: true, planExpiresAt: true },
  });

  if (!user) return false;

  // التحقق من انتهاء الصلاحية
  if (user.planExpiresAt && new Date(user.planExpiresAt) < new Date()) {
    // تحديث الخطة إلى المجانية
    await prisma.user.update({
      where: { id: userId },
      data: { plan: 'FREE', planExpiresAt: null },
    });
    return requiredPlan === 'FREE';
  }

  const planHierarchy: Record<string, number> = { FREE: 0, PRO: 1, ENTERPRISE: 2 };
  return planHierarchy[user.plan as string] >= planHierarchy[requiredPlan];
}
