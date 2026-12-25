import { type NextRequest, NextResponse } from 'next/server';

/**
 * A quick first check for private pages: no login cookie means go to the login page,
 * then back to the same address. The pages themselves check the session properly.
 */
export function proxy(request: NextRequest) {
  const loggedIn = request.cookies.getAll().some((cookie) => cookie.name.endsWith('better-auth.session_token'));
  if (loggedIn) return NextResponse.next();

  const login = new URL('/login', request.url);
  login.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ['/dashboard/:path*', '/funding', '/donation-requests/:id'],
};
