import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const userCookie = request.cookies.get('user')?.value;
  const path = request.nextUrl.pathname;

  if (path.startsWith('/admin')) {
    if (!userCookie) return NextResponse.redirect(new URL('/login', request.url));
    try {
      const user = JSON.parse(userCookie);
      if (user.role !== 'admin') return NextResponse.redirect(new URL('/', request.url));
    } catch (e) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  return NextResponse.next();
}