import { inferAdditionalFields } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        bloodGroup: { type: 'string', required: true },
        district: { type: 'string', required: true },
        upazila: { type: 'string', required: true },
      },
    }),
  ],
});

/** Only addresses on this website, so a link cannot send people somewhere else after login. */
export function safeNext(next: string | null | undefined) {
  return next && /^\/(?![/\\])/.test(next) ? next : '/dashboard';
}

/** A full page load, so every part of the page sees the new login state. */
export const goTo = (path: string) => window.location.assign(path);

export async function logOut() {
  await authClient.signOut();
  goTo('/');
}
