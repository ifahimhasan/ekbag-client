'use client';

import { Wallet } from 'lucide-react';
import { useState } from 'react';
import { formatTimestamp, plural, taka } from '@/lib/format';
import { useFundings } from '@/lib/queries';
import { cn } from '@/lib/utils';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Pagination } from '../ui/pagination';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { GiveFundDialog } from './give-fund-dialog';

const PER_PAGE = 8;

/** askedAmount comes from the home page, where people can pick an amount before they log in. */
export function FundingList({ name, askedAmount }: { name: string; askedAmount: number | null }) {
  const [page, setPage] = useState(1);
  const [giving, setGiving] = useState(askedAmount !== null);
  const { data, error, refetch, isPlaceholderData } = useFundings(page, PER_PAGE);

  return (
    <>
      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[360px_1fr]">
        <div className="flex flex-col rounded-[28px] bg-wait-soft p-6 md:p-8">
          <p className="font-semibold text-wait-ink">Total funds</p>
          <p className="mt-2 text-[clamp(42px,5vw,58px)] leading-[1.05] font-semibold tracking-[-0.034em]">
            {data ? taka(data.totalAmount) : '৳...'}
          </p>
          <p className="mt-2 text-[#4f4636]">{data ? `From ${plural(data.total, 'contribution', 'contributions')}` : 'Counting'}</p>
          <Button onClick={() => setGiving(true)} className="mt-7 self-start">
            Give fund
          </Button>
        </div>

        {error && !data ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : !data ? (
          <Skeleton className="h-130" />
        ) : data.total === 0 ? (
          <EmptyState icon={Wallet} title="No contributions yet" text="Be the first to give. Your name will show here." />
        ) : (
          <div>
            <Card className={cn('overflow-hidden transition-opacity', isPlaceholderData && 'opacity-60')}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col" className="text-right">
                      Amount
                    </th>
                    <th scope="col" className="text-right">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((row) => (
                    <tr key={row.id}>
                      <th scope="row">
                        <span className="flex items-center gap-3">
                          <Avatar name={row.name} className="size-9.5 bg-wait-soft text-wait-ink max-sm:hidden" />
                          <span className="break-words">{row.name}</span>
                        </span>
                      </th>
                      <td className="text-right font-semibold">{taka(row.amount)}</td>
                      <td className="text-right whitespace-nowrap text-slate">{formatTimestamp(row.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Pagination {...data} onChange={setPage} />
          </div>
        )}
      </div>
      {giving && <GiveFundDialog name={name} initialAmount={askedAmount ?? 500} onClose={() => setGiving(false)} />}
    </>
  );
}
