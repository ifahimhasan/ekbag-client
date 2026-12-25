import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Assistant } from '@/components/assistant/assistant';
import { BottomNav } from '@/components/dashboard/bottom-nav';
import { Sidebar } from '@/components/dashboard/sidebar';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await requireUser('/dashboard');
  return (
    <div className="flex min-h-dvh flex-col bg-fog md:grid md:grid-cols-[78px_1fr] lg:grid-cols-[256px_1fr]">
      <Sidebar user={user} />
      <main className="flex min-w-0 flex-1 flex-col px-4 pt-6 pb-9 md:px-6 md:pt-7.5 md:pb-20 lg:px-9 lg:pt-9">{children}</main>
      <BottomNav user={user} />
      <Assistant />
    </div>
  );
}
