'use node';

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getTokenFromCookie, verifyToken } from '@/lib/auth';

const protectedPaths = ['/profile', '/download'];
const authPaths = ['/login', '/register'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  const isProtected = protectedPaths.some(path => pathname.startsWith(path));
  const isAuth = authPaths.some(path => pathname.startsWith(path));

  const cookieHeader = request.headers.get('cookie');
  const token = getTokenFromCookie(cookieHeader);
  let isAuthenticated = false;

  if (token) {
    const decoded = verifyToken(token);
    isAuthenticated = !!decoded;
  }

  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuth && isAuthenticated) {
    return NextResponse.redirect(new URL('/profile', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/download', '/login', '/register'],
};