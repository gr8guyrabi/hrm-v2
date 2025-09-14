// app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { findUserById } from '@/features/auth/services/authServices';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) return NextResponse.json({ success: false, data: null });

  try {
    const decoded: { id: string } = jwt.verify(token, JWT_SECRET) as {
      id: string;
    };
    const user = await findUserById(decoded.id);
    if (!user) return NextResponse.json({ success: false, data: null });

    return NextResponse.json({ success: true, data: user });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}
