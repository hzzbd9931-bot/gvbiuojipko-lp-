import { NextAuthOptions } from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import FacebookProvider from 'next-auth/providers/facebook';
import AppleProvider from 'next-auth/providers/apple';
import TwitterProvider from 'next-auth/providers/twitter';
import bcrypt from 'bcryptjs';
import prisma from './prisma';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as NextAuthOptions['adapter'],
  providers: [
    // تسجيل الدخول بالبريد وكلمة المرور
    CredentialsProvider({
      id: 'credentials',
      name: 'credentials',
      credentials: {
        email: { label: 'البريد الإلكتروني', type: 'email' },
        password: { label: 'كلمة المرور', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('يرجى إدخال البريد الإلكتروني وكلمة المرور');
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) {
          throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          plan: user.plan,
          planExpiresAt: user.planExpiresAt,
        };
      },
    }),

    // تسجيل الدخول برقم الهاتف
    CredentialsProvider({
      id: 'phone',
      name: 'phone',
      credentials: {
        phone: { label: 'رقم الهاتف', type: 'tel' },
        code: { label: 'رمز التحقق', type: 'text' },
      },
      async authorize(credentials) {
        if (!credentials?.phone || !credentials?.code) {
          throw new Error('يرجى إدخال رقم الهاتف ورمز التحقق');
        }

        // التحقق من رمز الهاتف
        const verification = await prisma.phoneVerificationCode.findFirst({
          where: {
            phone: credentials.phone,
            code: credentials.code,
            expires: { gt: new Date() },
          },
          orderBy: { createdAt: 'desc' },
        });

        if (!verification) {
          throw new Error('رمز التحقق غير صحيح أو منتهي الصلاحية');
        }

        // حذف رمز التحقق المستخدم
        await prisma.phoneVerificationCode.delete({
          where: { id: verification.id },
        });

        // البحث عن المستخدم أو إنشاءه
        let user = await prisma.user.findUnique({
          where: { phone: credentials.phone },
        });

        if (!user) {
          user = await prisma.user.create({
            data: {
              phone: credentials.phone,
              phoneVerified: new Date(),
            },
          });
        } else {
          await prisma.user.update({
            where: { id: user.id },
            data: { phoneVerified: new Date() },
          });
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          phone: user.phone,
          image: user.image,
          role: user.role,
          plan: user.plan,
        };
      },
    }),

    // Google
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // Facebook
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),

    // Apple
    AppleProvider({
      clientId: process.env.APPLE_ID!,
      clientSecret: process.env.APPLE_SECRET!,
    }),

    // Twitter/X
    TwitterProvider({
      clientId: process.env.TWITTER_CLIENT_ID!,
      clientSecret: process.env.TWITTER_CLIENT_SECRET!,
      version: '2.0',
    }),
  ],
  
  pages: {
    signIn: '/login',
    signOut: '/login',
    error: '/login',
    newUser: '/register',
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 يوم
  },

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.plan = user.plan;
        token.planExpiresAt = user.planExpiresAt;
      }

      // تحديث الجلسة عند تغيير الخطة
      if (trigger === 'update' && session?.plan) {
        token.plan = session.plan;
        token.planExpiresAt = session.planExpiresAt;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.plan = token.plan as string;
        session.user.planExpiresAt = token.planExpiresAt as Date | null;
      }
      return session;
    },

    async signIn({ user, account }) {
      // التحقق من أن المستخدم غير محظور
      if (user.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
        });
        
        if (dbUser?.role === 'MODERATOR') {
          return false;
        }
      }
      return true;
    },
  },

  events: {
    async signIn({ user }) {
      // تحديث آخر تسجيل دخول
      if (user.id) {
        await prisma.user.update({
          where: { id: user.id },
          data: { updatedAt: new Date() },
        });
      }
    },
  },

  debug: process.env.NODE_ENV === 'development',
};
