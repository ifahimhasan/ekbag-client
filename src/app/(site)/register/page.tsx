import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { RegisterForm } from '@/components/auth/register-form';
import { Footer } from '@/components/layout/footer';
import { safeNext } from '@/lib/safe-next';
import { getUserOrGuest } from '@/lib/session';

export const metadata: Metadata = { title: 'Join as a donor' };

export default async function RegisterPage({ searchParams }: PageProps<'/register'>) {
  const { next } = await searchParams;
  const target = safeNext(typeof next === 'string' ? next : null);
  if (await getUserOrGuest()) redirect(target);
  return (
    <>
      <RegisterForm next={target} />
      <Footer />
    </>
  );
}
