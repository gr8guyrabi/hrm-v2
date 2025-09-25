// app/api/auth/verify/route.ts
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get('cookie') || '';
    const token = cookieHeader
      .split('; ')
      .find((c) => c.startsWith(`${COOKIE_NAME}=`))
      ?.split('=')[1];

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Not authenticated' },
        { status: 401 },
      );
    }

    const payload = jwt.verify(token, JWT_SECRET) as {
      id: number;
      email: string;
      name: string;
      role: string;
    };

    return NextResponse.json({
      success: true,
      data: {
        id: payload.id,
        email: payload.email,
        role: payload.role,
        name: payload.name,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: 'Invalid token' },
      { status: 401 },
    );
  }
}
