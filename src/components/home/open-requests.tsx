'use client';

import { HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { plural } from '@/lib/format';
import { useOpenRequests } from '@/lib/queries';
import { BLOOD_GROUPS } from '@/lib/types';
import { Reveal } from '../motion/reveal';
import { RequestCard } from '../requests/request-card';
import { Button } from '../ui/button';
import { ChipGroup } from '../ui/chip';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';

const OPTIONS = ['All', ...BLOOD_GROUPS] as const;

export function OpenRequests() {
  const [group, setGroup] = useState<(typeof OPTIONS)[number]>('All');
  const chosen = group !== 'All';
  const { data, error, refetch } = useOpenRequests({ limit: 6, bloodGroup: chosen ? group : undefined });

  return (
    <section className="bg-fog pt-8 pb-13 md:pt-16 md:pb-26">
      <div className="page">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="heading">Who can you help today?</h2>
            <p className="lead">Choose your blood group to see only the requests you can answer.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/donation-requests">See all requests</Link>
          </Button>
        </Reveal>
        <ChipGroup label="Your blood group" options={OPTIONS} value={group} onChange={setGroup} className="mt-7" />
        <p aria-live="polite" className="my-4.5 min-h-6 font-medium">
          {data &&
            (chosen
              ? `${plural(data.total, 'request', 'requests')} can use ${group} blood`
              : `${plural(data.total, 'request is', 'requests are')} waiting for a donor`)}
        </p>
        {error && !data ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : data?.items.length === 0 ? (
          <EmptyState icon={HeartHandshake} title="Nobody is waiting right now" text="New requests show here as soon as someone posts one." />
        ) : (
          <div className="grid gap-5 max-sm:no-scrollbar max-sm:-mx-4.5 max-sm:auto-cols-[86%] max-sm:grid-cols-none max-sm:grid-flow-col max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-4.5 max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-4.5 max-sm:pt-1 max-sm:pb-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {data
              ? data.items.map((request) => (
                  <div key={request.id} className="snap-start">
                    <RequestCard request={request} highlight={chosen} />
                  </div>
                ))
              : Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-76" />)}
          </div>
        )}
      </div>
    </section>
  );
}
