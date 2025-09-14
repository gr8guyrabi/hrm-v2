import { NextRequest, NextResponse } from 'next/server';
import { login } from '@/features/auth/services/authServices';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const data = await login({ email, password });
  if (data.success && data.data) {
    const response = NextResponse.json(data);

    // Set HttpOnly cookie
    response.cookies.set({
      name: 'token',
      value: data.data.token,
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60, // 1 hour
    });

    return response;
  }

  return NextResponse.json(data);
}
