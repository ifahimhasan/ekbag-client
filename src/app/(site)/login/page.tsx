import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/auth/login-form';
import { WaitingPanel } from '@/components/auth/waiting-panel';
import { Footer } from '@/components/layout/footer';
import { Note } from '@/components/ui/note';
import { PageHeading } from '@/components/ui/page-heading';
import { safeNext } from '@/lib/safe-next';
import { getUserOrGuest } from '@/lib/session';

export const metadata: Metadata = { title: 'Log in' };

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { next } = await searchParams;
  const target = safeNext(typeof next === 'string' ? next : null);
  if (await getUserOrGuest()) redirect(target);

  return (
    <>
      <div className="page grid flex-1 gap-10 pt-8 pb-12 md:grid-cols-[1fr_.8fr] md:pt-14 md:pb-18 lg:grid-cols-[440px_1fr] lg:gap-22">
        <div>
          {next && (
            <Note tone="help" className="mb-5.5">
              {target.startsWith('/donation-requests/') ? 'Log in to see this request.' : 'Log in to open this page.'} We will take you
              there.
            </Note>
          )}
          <PageHeading title="Log in">Welcome back. Your requests are where you left them.</PageHeading>
          <LoginForm next={target} />
        </div>
        <WaitingPanel />
      </div>
      <Footer />
    </>
  );
}
