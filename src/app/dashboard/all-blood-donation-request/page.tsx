import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { RequestManager } from '@/components/dashboard/request-manager';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'All blood donation requests' };

export default async function AllRequestsPage() {
  const user = await requireUser('/dashboard/all-blood-donation-request');
  if (user.role === 'donor') notFound();
  const admin = user.role === 'admin';
  return (
    <>
      <DashboardHeading title="All blood donation requests">
        {admin ? 'You can edit, close or delete any request.' : 'You can see every request and update its status.'}
      </DashboardHeading>
      <Suspense>
        <RequestManager scope="all" mode={admin ? 'manage' : 'status'} />
      </Suspense>
    </>
  );
}
