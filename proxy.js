import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

export async function proxy(request) {
  // Protected routes matcher
  const protectedRoutes = ['/products', '/product', '/'];
  const { pathname } = request.nextUrl;

  // Check if current route is exactly '/' or starts with protected prefixes
  const isProtected = pathname === '/' || protectedRoutes.some(route => pathname.startsWith(route) && route !== '/');

  if (isProtected) {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      // No token found, redirect to login
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify token
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        throw new Error('JWT_SECRET is not set');
      }

      const encodedSecret = new TextEncoder().encode(secret);
      
      // jwtVerify will throw an error if token is invalid or expired
      await jwtVerify(token, encodedSecret);
      
      // Token is valid, allow request to proceed
      return NextResponse.next();
    } catch (error) {
      // Token is invalid/expired, redirect to login
      console.error('Invalid token in middleware:', error.message);
      
      // Also clear the invalid cookie
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('auth_token');
      return response;
    }
  }

  // Prevent authenticated users from accessing login/signup
  const authRoutes = ['/login', '/signup'];
  if (authRoutes.includes(pathname)) {
    const token = request.cookies.get('auth_token')?.value;
    if (token) {
      try {
        const encodedSecret = new TextEncoder().encode(process.env.JWT_SECRET);
        await jwtVerify(token, encodedSecret);
        return NextResponse.redirect(new URL('/products', request.url));
      } catch (error) {
        // Invalid token on auth route, just let them see the login/signup page
      }
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
