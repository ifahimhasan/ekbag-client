/** Only addresses on this website, so a link cannot send people somewhere else after login. */
export function safeNext(next: string | null | undefined) {
  return next && /^\/(?![/\\])/.test(next) ? next : '/dashboard';
}
