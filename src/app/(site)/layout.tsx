import type { ReactNode } from 'react';
import { Assistant } from '@/components/assistant/assistant';
import { EmergencyBar } from '@/components/layout/emergency-bar';
import { Header } from '@/components/layout/header';
import { getUserOrGuest } from '@/lib/session';

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const user = await getUserOrGuest();
  return (
    <div className="flex min-h-dvh flex-col">
      <EmergencyBar />
      <Header user={user} />
      <main className="flex flex-1 flex-col">{children}</main>
      <Assistant />
    </div>
  );
}
