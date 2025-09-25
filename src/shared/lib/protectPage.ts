// lib/auth.ts
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

export type UserPayload = {
  id: number;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
};

export async function protectServerPage(
  requiredRole?: 'admin' | 'user',
): Promise<UserPayload> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) redirect('/login');

  try {
    const payload = jwt.verify(token, JWT_SECRET) as UserPayload;

    if (requiredRole && payload.role !== requiredRole) {
      redirect('/unauthorized');
    }

    return payload;
  } catch {
    redirect('/login');
  }
}
