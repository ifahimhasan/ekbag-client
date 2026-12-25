'use client';

import { SearchX } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { query } from '@/lib/api';
import { plural } from '@/lib/format';
import { useOpenRequests } from '@/lib/queries';
import { BLOOD_GROUPS } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ChipGroup } from '../ui/chip';
import { SelectField } from '../ui/field';
import { Pagination } from '../ui/pagination';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { RequestCard } from './request-card';

const OPTIONS = ['All', ...BLOOD_GROUPS] as const;
const EVERYWHERE = 'All districts';
const PER_PAGE = 9;

/** Every pending request. The filters live in the address, so a reload or a shared link keeps them. */
export function RequestList() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const group = OPTIONS.find((option) => option === params.get('group')) ?? 'All';
  const district = params.get('district') ?? undefined;
  const page = Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1);
  const chosen = group !== 'All';

  const { data, error, refetch, isPlaceholderData } = useOpenRequests({
    page,
    limit: PER_PAGE,
    bloodGroup: chosen ? group : undefined,
    district,
  });

  function show(next: { group?: string; district?: string; page?: number }) {
    const merged = { group: chosen ? group : undefined, district, ...next };
    router.replace(`${pathname}${query({ ...merged, page: next.page && next.page > 1 ? next.page : undefined })}`, {
      scroll: next.page !== undefined,
    });
  }

  return (
    <>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold">Your blood group</p>
          <ChipGroup
            label="Your blood group"
            options={OPTIONS}
            value={group}
            onChange={(value) => show({ group: value === 'All' ? undefined : value })}
          />
        </div>
        <SelectField
          label="District"
          className="w-full sm:w-57.5"
          value={district ?? EVERYWHERE}
          options={[...new Set([EVERYWHERE, ...(data?.districts ?? []), ...(district ? [district] : [])])]}
          onChange={(event) => show({ district: event.target.value === EVERYWHERE ? undefined : event.target.value })}
        />
      </div>
      <p aria-live="polite" className="mt-5.5 mb-4.5 min-h-6 font-medium">
        {data &&
          (chosen
            ? `${plural(data.total, 'request', 'requests')} can use ${group} blood`
            : `${plural(data.total, 'request is', 'requests are')} waiting`)}
      </p>

      {error && !data ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : !data ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PER_PAGE }, (_, i) => (
            <Skeleton key={i} className="h-76" />
          ))}
        </div>
      ) : data.items.length === 0 ? (
        <EmptyState icon={SearchX} title="No request fits this filter" text="Try another district, or show every group.">
          <Button variant="outline" onClick={() => router.replace(pathname, { scroll: false })}>
            Clear filters
          </Button>
        </EmptyState>
      ) : (
        <>
          <div className={cn('grid gap-5 transition-opacity sm:grid-cols-2 lg:grid-cols-3', isPlaceholderData && 'opacity-60')}>
            {data.items.map((request) => (
              <RequestCard key={request.id} request={request} highlight={chosen} />
            ))}
          </div>
          <Pagination {...data} onChange={(value) => show({ page: value })} />
        </>
      )}
    </>
  );
}
