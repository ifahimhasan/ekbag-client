'use client';

import { ChevronLeft, FileQuestion } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useState } from 'react';
import { ApiError } from '@/lib/api';
import { canGive } from '@/lib/blood';
import { formatDate, formatTime, neededLabel } from '@/lib/format';
import { useRequest } from '@/lib/queries';
import type { RequestDetails as Request, User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MobileActions } from '../layout/mobile-actions';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { GroupBadge } from '../ui/group-badge';
import { Note } from '../ui/note';
import { StatusPill } from '../ui/pill';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { DonateDialog } from './donate-dialog';
import { StatusSteps } from './status-steps';

const Fact = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-sm text-slate">{label}</dt>
    <dd className="mt-0.75 font-semibold break-words">{children}</dd>
  </div>
);

const Panel = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn('rounded-[28px] p-6 md:p-7', className)}>{children}</div>
);

function ActionPanel({ request, user, onDonate }: { request: Request; user: User; onDonate: () => void }) {
  if (request.status === 'pending' && request.isMine) {
    return (
      <Panel className="border border-line bg-white shadow-card">
        <h2 className="title">This is your request</h2>
        <p className="mt-2 text-slate">You cannot donate to your own request. You can edit or delete it from your requests.</p>
        <Button asChild variant="outline" className="mt-5.5 w-full">
          <Link href="/dashboard/my-donation-requests">Go to my requests</Link>
        </Button>
      </Panel>
    );
  }

  if (request.status === 'pending') {
    const match = canGive(user.bloodGroup, request.bloodGroup);
    return (
      <Panel className="border border-line bg-white shadow-card">
        {user.status === 'blocked' ? (
          <Note tone="wait">Your account is blocked, so you cannot accept a request right now.</Note>
        ) : (
          <Note tone={match ? 'safe' : 'wait'}>
            {match
              ? `Your ${user.bloodGroup} blood can help this patient.`
              : `Your ${user.bloodGroup} blood does not match. Ask the hospital before you confirm.`}
          </Note>
        )}
        <p className="mt-5.5 text-[25px] leading-tight font-semibold tracking-tight">{neededLabel(request.donationDate)}</p>
        <p className="mt-2 text-slate">Confirm only if you can reach the hospital on this day.</p>
        <Button onClick={onDonate} disabled={user.status === 'blocked'} className="mt-5.5 w-full">
          Donate
        </Button>
      </Panel>
    );
  }

  if (request.status === 'inprogress') {
    return (
      <Panel className="bg-help-soft">
        <h2 className="title">{request.isDonor ? 'You are the donor' : 'A donor has accepted'}</h2>
        {request.donor && (
          <div className="mt-4.5 flex items-center gap-3.25">
            <Avatar name={request.donor.name} className="size-12 bg-help text-white" />
            <div>
              <p className="font-semibold">{request.donor.name}</p>
              {request.donor.email && (
                <a href={`mailto:${request.donor.email}`} className="text-sm break-all text-[#414957] underline-offset-2 hover:underline">
                  {request.donor.email}
                </a>
              )}
            </div>
          </div>
        )}
        <p className="mt-4.5 text-[#414957]">
          {request.isDonor
            ? `Go to ${request.hospital} on ${formatDate(request.donationDate)} at ${formatTime(request.donationTime)}. Eat well and bring an ID.`
            : 'The request closes after the donation.'}
        </p>
      </Panel>
    );
  }

  const done = request.status === 'done';
  return (
    <Panel className={done ? 'bg-safe-soft' : 'bg-line'}>
      <h2 className={cn('title', done && 'text-safe')}>{done ? 'This donation is done' : 'This request was canceled'}</h2>
      <p className="mt-2 text-[#414957]">
        {done ? 'Thank you to everyone who helped.' : 'The patient no longer needs a donor from this request.'}
      </p>
      <Button asChild variant="outline" className="mt-5.5 w-full">
        <Link href="/donation-requests">See open requests</Link>
      </Button>
    </Panel>
  );
}

export function RequestDetails({ id, user }: { id: string; user: User }) {
  const { data: request, error, refetch } = useRequest(id);
  const [donating, setDonating] = useState(false);

  if (error && !request) {
    const missing = error instanceof ApiError && (error.status === 404 || error.status === 400);
    return missing ? (
      <EmptyState icon={FileQuestion} title="This request is not here" text="The link may be old, or the request was deleted.">
        <Button asChild>
          <Link href="/donation-requests">See donation requests</Link>
        </Button>
      </EmptyState>
    ) : (
      <ErrorState error={error} onRetry={refetch} />
    );
  }
  if (!request) {
    return (
      <div className="mt-14 grid gap-5 md:grid-cols-[1fr_290px] lg:grid-cols-[1fr_380px]">
        <Skeleton className="h-150" />
        <Skeleton className="h-60" />
      </div>
    );
  }

  const canDonate = request.status === 'pending' && !request.isMine && user.status === 'active';

  return (
    <>
      <Link href="/donation-requests" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
        <ChevronLeft size={18} aria-hidden />
        All requests
      </Link>
      <div className="mt-3 grid items-start gap-4 md:grid-cols-[1fr_290px] lg:grid-cols-[1fr_380px] lg:gap-5">
        <Card className="rounded-[28px] p-5 md:p-9">
          <div className="flex flex-wrap items-center gap-4.5">
            <GroupBadge group={request.bloodGroup} className="size-19 rounded-[20px] text-[28px]" />
            <div className="flex-[1_1_170px]">
              <h1 className="text-[clamp(28px,3vw,36px)] leading-tight font-semibold tracking-tight">{request.recipientName}</h1>
              <p className="mt-1 text-slate">
                {request.upazila}, {request.district}
              </p>
            </div>
            <StatusPill status={request.status} />
          </div>
          <StatusSteps status={request.status} />

          <h2 className="mt-8.5 text-[19px] font-semibold tracking-tight">Why the blood is needed</h2>
          <p className="mt-2 max-w-[62ch] text-[17px] break-words whitespace-pre-line">{request.message}</p>

          <h2 className="mt-8 text-[19px] font-semibold tracking-tight">Where and when</h2>
          <dl className="mt-3.5 grid gap-5 sm:grid-cols-2">
            <Fact label="Hospital">{request.hospital}</Fact>
            <Fact label="Full address">{request.address}</Fact>
            <Fact label="Donation date">{formatDate(request.donationDate)}</Fact>
            <Fact label="Donation time">{formatTime(request.donationTime)}</Fact>
            <Fact label="District">{request.district}</Fact>
            <Fact label="Upazila">{request.upazila}</Fact>
          </dl>

          <h2 className="mt-8 text-[19px] font-semibold tracking-tight">Requested by</h2>
          <div className="mt-3.5 flex items-center gap-3.25">
            <Avatar name={request.requesterName} className="bg-fog text-ink" />
            <div>
              <p className="font-semibold">{request.requesterName}</p>
              <p className="text-sm break-all text-slate">{request.requesterEmail}</p>
            </div>
          </div>
        </Card>
        <aside aria-live="polite" className="md:sticky md:top-25">
          <ActionPanel request={request} user={user} onDonate={() => setDonating(true)} />
        </aside>
      </div>
      <DonateDialog request={request} user={user} open={donating} onClose={() => setDonating(false)} />
      {canDonate && (
        <div className="max-md:contents">
          <MobileActions>
            <span className="pl-1.5 font-semibold">{neededLabel(request.donationDate)}</span>
            <Button onClick={() => setDonating(true)}>Donate</Button>
          </MobileActions>
        </div>
      )}
    </>
  );
}
