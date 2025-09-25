import { NextResponse, NextRequest } from 'next/server';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'supersecret',
);

const protectedRoutes = ['/dashboard', '/profile'];

const authRoutes = ['/login'];

export async function middleware(req: NextRequest) {
  const token = req.cookies.get(`${process.env.COOKIE_NAME}`)?.value;
  const pathname = req.nextUrl.pathname;
  console.log(pathname);

  if (token && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  if (!token && protectedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard', '/profile', '/login'],
};
