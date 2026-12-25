import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FogPage } from '@/components/layout/fog-page';
import { RequestList } from '@/components/requests/request-list';
import { PageHeading } from '@/components/ui/page-heading';

export const metadata: Metadata = {
  title: 'Donation requests',
  description: 'People in Bangladesh who are waiting for a blood donor right now.',
};

export default function DonationRequestsPage() {
  return (
    <FogPage>
      <PageHeading title="Donation requests">These people are waiting for a donor. The most urgent come first.</PageHeading>
      <Suspense>
        <RequestList />
      </Suspense>
    </FogPage>
  );
}
