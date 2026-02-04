import 'next-auth';
import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      plan: string;
      planExpiresAt?: Date | null;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: string;
    plan: string;
    planExpiresAt?: Date | null;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    plan: string;
    planExpiresAt?: Date | null;
  }
}
