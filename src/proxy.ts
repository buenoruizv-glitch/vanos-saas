import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const roleCookie = request.cookies.get('vanos-role')?.value;
  const path = request.nextUrl.pathname;

  // Si no hay cookie de sesión/rol, redirigir al login
  if (!roleCookie && (path.startsWith('/admin') || path.startsWith('/worker') || path.startsWith('/client'))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Protección de rutas cruzadas según el rol
  if (roleCookie === 'worker' && path.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/worker/dashboard', request.url));
  }
  if (roleCookie === 'client' && (path.startsWith('/admin') || path.startsWith('/worker'))) {
    return NextResponse.redirect(new URL('/client/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/admin/:path*',
    '/worker/:path*',
    '/client/:path*'
  ],
};
