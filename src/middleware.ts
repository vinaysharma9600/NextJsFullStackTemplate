import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
// import { verifyToken } from '@/lib/jwt';

export async function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const path = url.pathname;

  // 🔒 Public routes (no auth required)
  const publicRoutes = ['/login', '/forgot-password', '/reset-password', '/unauthorized'];

  // 🚪 Skip middleware for public pages
  if (publicRoutes.some(route => path.startsWith(route))) {
    return NextResponse.next();
  }

  // 🧭 Protected routes by role
  const adminRoutes = ['/dashboard', '/users'];
  const userRoutes = ['/user-dashboard'];

  // 🧩 Determine route type
  const isAdminRoute = adminRoutes.some(route => path.startsWith(route));
  const isUserRoute = userRoutes.some(route => path.startsWith(route));

  // 🍪 Get tokens from cookies
  const adminToken = request.cookies.get('admin_jwt')?.value;
  
  const userType = request.cookies.get('userType')?.value;

  // 🧠 Determine which token to use
  const token = adminToken;

  // 🚫 No token = redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    // ✅ Verify token
    // const decoded: any = verifyToken(token);

    // 🚫 Role mismatch: block access
    if (isAdminRoute && userType !== 'Admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    if (isUserRoute && userType !== 'User') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // ✅ All checks passed
    return NextResponse.next();
  } catch (error) {
    console.error('❌ Invalid token in middleware:', error);
    // ❌ Invalid token = clear cookies + redirect
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('admin_jwt');
    response.cookies.delete('user_jwt');
    response.cookies.delete('userType');
    return response;
  }
}

// ✅ Only run middleware on protected routes
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/users/:path*',
    '/user-dashboard/:path*',
  ],
};
