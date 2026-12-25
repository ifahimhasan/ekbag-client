import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import type { User } from './types';

/**
 * The logged in user, checked by the server.
 * null means "not logged in". A server problem throws instead, so it never looks like a logout.
 */
export const getUser = cache(async (): Promise<User | null> => {
  const store = await cookies();
  if (!store.getAll().some((cookie) => cookie.name.endsWith('better-auth.session_token'))) return null;

  const apiUrl = (process.env.API_URL ?? 'http://localhost:5000').replace(/\/+$/, '');
  const response = await fetch(`${apiUrl}/api/auth/get-session`, {
    headers: { cookie: store.toString() },
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Session check failed with ${response.status}`);
  const session = (await response.json()) as { user: User } | null;
  return session?.user ?? null;
});

/** For public pages: when the check fails, show the page as a visitor would see it. */
export const getUserOrGuest = async () => {
  try {
    return await getUser();
  } catch (error) {
    if (error instanceof Error && 'digest' in error) throw error; // Next.js uses these internally
    console.error(error);
    return null;
  }
};

/** For private pages: visitors log in first and then come back to the same address. */
export async function requireUser(path: string) {
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(path)}`);
  return user;
}
