'use client';

import Link from 'next/link';
import { useOpenRequests, useRequestRows, useStats } from '@/lib/queries';
import type { User } from '@/lib/types';
import { RequestCard } from '../requests/request-card';
import { Button } from '../ui/button';
import { DashboardHeading } from './dashboard-heading';
import { RequestTable } from './request-table';
import { StaffOverview } from './staff-overview';

function StaffLine() {
  const { data } = useStats();
  return data ? `${data.byStatus.pending} requests are waiting and ${data.byStatus.inprogress} are in progress.` : 'Loading the numbers';
}

/** Up to three recent requests. A donor without any sees a first step instead of an empty table. */
function RecentRequests({ user }: { user: User }) {
  const { data } = useRequestRows('mine', { page: 1, limit: 3 });
  const { data: open } = useOpenRequests({ limit: 1, bloodGroup: user.bloodGroup });
  if (!data) return null;
  if (data.items.length > 0) {
    return (
      <section>
        <h2 className="mb-3.5 text-[25px] font-semibold tracking-tight">Your recent requests</h2>
        <RequestTable rows={data.items} mode="manage" />
        <Button asChild variant="outline" className="mt-4.5">
          <Link href="/dashboard/my-donation-requests">View my all requests</Link>
        </Button>
      </section>
    );
  }
  return (
    <section className="flex flex-wrap items-center justify-between gap-5.5 rounded-[28px] bg-safe-soft p-6 md:p-8.5">
      <div>
        <h2 className="text-[29px] leading-tight font-semibold tracking-tight">You are ready to help</h2>
        <p className="mt-2.5 max-w-[48ch] text-[17px] text-safe-ink">
          {open && open.total > 0 && `${open.total} open ${open.total === 1 ? 'request' : 'requests'} can use your ${user.bloodGroup} blood. `}
          Choose one, or post your own when someone you know needs blood.
        </p>
      </div>
      <Button asChild>
        <Link href={`/donation-requests?group=${encodeURIComponent(user.bloodGroup)}`}>See matching requests</Link>
      </Button>
    </section>
  );
}

function Waiting({ user }: { user: User }) {
  const staff = user.role !== 'donor';
  const group = staff ? undefined : user.bloodGroup;
  const { data: open } = useOpenRequests({ limit: 9, bloodGroup: group });
  const { data: mine } = useRequestRows('mine', { page: 1, limit: 50, status: 'pending' });
  if (!open || !mine) return null;
  const own = new Set(mine.items.map((request) => request.id));
  const requests = open.items.filter((request) => !own.has(request.id)).slice(0, 3);
  if (requests.length === 0) return null;
  return (
    <section className="mt-9">
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[25px] font-semibold tracking-tight">{staff ? 'Waiting for a donor' : 'Requests you can answer'}</h2>
        <Link
          href={`/donation-requests${group ? `?group=${encodeURIComponent(group)}` : ''}`}
          className="font-semibold text-act-dark underline underline-offset-4"
        >
          See all
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {requests.map((request) => (
          <RequestCard key={request.id} request={request} highlight={!staff} />
        ))}
      </div>
    </section>
  );
}

export function Overview({ user }: { user: User }) {
  const staff = user.role !== 'donor';
  return (
    <>
      <DashboardHeading title={`Welcome, ${user.name}`} create>
        {staff ? <StaffLine /> : `${user.bloodGroup} donor in ${user.upazila}, ${user.district}`}
      </DashboardHeading>
      {staff ? <StaffOverview role={user.role} /> : <RecentRequests user={user} />}
      <Waiting user={user} />
    </>
  );
}
