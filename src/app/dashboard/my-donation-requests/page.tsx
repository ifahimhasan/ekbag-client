import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { RequestManager } from '@/components/dashboard/request-manager';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'My donation requests' };

export default async function MyRequestsPage() {
  await requireUser('/dashboard/my-donation-requests');
  return (
    <>
      <DashboardHeading title="My donation requests" create>
        Track each request and close it after the donation.
      </DashboardHeading>
      <Suspense>
        <RequestManager scope="mine" mode="manage" />
      </Suspense>
    </>
  );
}
