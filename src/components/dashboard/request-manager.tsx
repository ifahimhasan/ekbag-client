'use client';

import { ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { STATUS_LABEL } from '@/lib/format';
import { useRequestRows } from '@/lib/queries';
import { STATUSES } from '@/lib/types';
import { useFilter } from '@/lib/use-filter';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Pagination } from '../ui/pagination';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { FilterChips } from './filter-chips';
import { RequestTable } from './request-table';

const OPTIONS = [['all', 'All'], ...STATUSES.map((status) => [status, STATUS_LABEL[status]] as const)] as const;

/** Filter, table and pages. Used for "my requests" and for "all requests". */
export function RequestManager({ scope, mode }: { scope: 'mine' | 'all'; mode: 'manage' | 'status' }) {
  const { status, page, setStatus, setPage } = useFilter(STATUSES);
  const { data, error, refetch, isPlaceholderData } = useRequestRows(scope, { page, limit: 8, status });

  // Deleting the last row of the last page leaves an empty page, so step back.
  const lastPage = data && !isPlaceholderData && page > 1 && page > data.pages ? Math.max(1, data.pages) : null;
  useEffect(() => {
    if (lastPage) setPage(lastPage);
  });

  return (
    <>
      <FilterChips label="Status" options={OPTIONS} counts={data?.counts} value={status ?? 'all'} onChange={setStatus} />
      {error && !data ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : !data ? (
        <Skeleton className="h-110" />
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="Nothing here yet"
          text={status ? `No request is ${STATUS_LABEL[status].toLowerCase()} right now.` : 'Create your first request and it will show here.'}
        >
          <Button asChild>
            <Link href="/dashboard/create-donation-request">Create request</Link>
          </Button>
        </EmptyState>
      ) : (
        <>
          <RequestTable rows={data.items} mode={mode} className={cn('transition-opacity', isPlaceholderData && 'opacity-60')} />
          <Pagination {...data} onChange={setPage} />
        </>
      )}
    </>
  );
}
