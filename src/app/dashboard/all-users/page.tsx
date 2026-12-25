import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { UserTable } from '@/components/dashboard/user-table';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'All users' };

export default async function AllUsersPage() {
  const user = await requireUser('/dashboard/all-users');
  if (user.role !== 'admin') notFound();
  return (
    <>
      <DashboardHeading title="All users">Block an account, or give someone a new role.</DashboardHeading>
      <Suspense>
        <UserTable myId={user.id} />
      </Suspense>
    </>
  );
}
