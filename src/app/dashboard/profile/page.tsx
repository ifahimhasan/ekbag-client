import type { Metadata } from 'next';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { ProfileForm } from '@/components/dashboard/profile-form';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Profile' };

export default async function ProfilePage() {
  const user = await requireUser('/dashboard/profile');
  return (
    <>
      <DashboardHeading title="Profile">This is what your donor card shows.</DashboardHeading>
      <ProfileForm user={user} />
    </>
  );
}
