import type { Metadata } from 'next';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { EditRequest } from '@/components/dashboard/edit-request';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Edit donation request' };

export default async function EditRequestPage({ params }: PageProps<'/dashboard/edit-donation-request/[id]'>) {
  const { id } = await params;
  await requireUser(`/dashboard/edit-donation-request/${id}`);
  return (
    <>
      <DashboardHeading title="Edit donation request">Changes show to donors at once.</DashboardHeading>
      <EditRequest id={id} />
    </>
  );
}
