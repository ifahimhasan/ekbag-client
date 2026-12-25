import type { Metadata } from 'next';
import { FogPage } from '@/components/layout/fog-page';
import { RequestDetails } from '@/components/requests/request-details';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Donation request' };

export default async function RequestPage({ params }: PageProps<'/donation-requests/[id]'>) {
  const { id } = await params;
  const user = await requireUser(`/donation-requests/${id}`);
  return (
    <FogPage>
      <RequestDetails id={id} user={user} />
    </FogPage>
  );
}
