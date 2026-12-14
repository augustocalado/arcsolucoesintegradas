import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE, sessaoValida } from '@/lib/admin-auth';

const PUBLICAS = ['/admin/login'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLICAS.includes(pathname)) {
    return NextResponse.next();
  }

  const ok = await sessaoValida(request.cookies.get(ADMIN_COOKIE)?.value);
  if (ok) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = '/admin/login';
  url.search = pathname === '/admin' ? '' : `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/admin/:path*'],
};
