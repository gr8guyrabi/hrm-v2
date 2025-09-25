import { NextResponse } from 'next/server';

const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out' });

  response.cookies.delete({
    name: COOKIE_NAME, // <- name goes inside the object
    path: '/', // must match the cookie path
    sameSite: 'lax', // optional
  });

  return response;
}
