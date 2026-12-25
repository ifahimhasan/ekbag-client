import { Ban } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { DashboardHeading } from '@/components/dashboard/dashboard-heading';
import { RequestForm } from '@/components/dashboard/request-form';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Create a donation request' };

export default async function CreateRequestPage({ searchParams }: PageProps<'/dashboard/create-donation-request'>) {
  const user = await requireUser('/dashboard/create-donation-request');
  const params = await searchParams;
  const read = (key: string) => (typeof params[key] === 'string' ? params[key] : undefined);
  return (
    <>
      <DashboardHeading title="Create a donation request">The more exact it is, the faster a donor can answer.</DashboardHeading>
      {user.status === 'blocked' ? (
        <EmptyState
          icon={Ban}
          title="Your account is blocked"
          text="You cannot create a request right now. You can still see your old requests. Contact us if this is a mistake."
        >
          <Button asChild>
            <Link href="/#contact">Contact us</Link>
          </Button>
        </EmptyState>
      ) : (
        <RequestForm
          requester={user}
          start={{ bloodGroup: read('bloodGroup'), district: read('district'), upazila: read('upazila') }}
        />
      )}
    </>
  );
}
