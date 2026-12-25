'use client';

import { Droplet, type LucideIcon, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { STATUS_LABEL, taka } from '@/lib/format';
import { useStats } from '@/lib/queries';
import { type Role, STATUSES, type Status } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, liftClass } from '../ui/card';
import { ErrorState, Skeleton } from '../ui/states';
import { RequestsChart } from './requests-chart';

const BAR: Record<Status, string> = { pending: 'bg-wait', inprogress: 'bg-help', done: 'bg-safe', canceled: 'bg-[#7c8594]' };
const ALL_REQUESTS = '/dashboard/all-blood-donation-request';

interface StatProps {
  icon: LucideIcon;
  color: string;
  value: string | number;
  label: string;
  href?: string;
}

function StatCard({ icon: Icon, color, value, label, href }: StatProps) {
  const card = (
    <Card className={cn('flex h-full items-center gap-4.5 p-4.5 md:max-lg:flex-col md:max-lg:items-start lg:p-6', href && liftClass)}>
      <span className={cn('grid size-14.5 shrink-0 place-items-center rounded-[18px]', color)}>
        <Icon size={26} aria-hidden />
      </span>
      <span>
        <span className="block text-[34px] leading-tight font-semibold tracking-tight">{value}</span>
        <span className="text-slate">{label}</span>
      </span>
    </Card>
  );
  return href ? (
    <Link href={href} className="rounded-[20px]">
      {card}
    </Link>
  ) : (
    card
  );
}

export function StaffOverview({ role }: { role: Role }) {
  const { data: stats, error, refetch } = useStats();
  if (error && !stats) return <ErrorState error={error} onRetry={refetch} />;
  if (!stats) {
    return (
      <div className="grid gap-5">
        <div className="grid gap-3 md:grid-cols-3 md:gap-5">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-27" />
          ))}
        </div>
        <Skeleton className="h-88" />
      </div>
    );
  }

  const most = Math.max(1, ...Object.values(stats.byStatus));
  return (
    <>
      <div className="grid gap-3 md:grid-cols-3 md:gap-5">
        <StatCard
          icon={Users}
          color="bg-safe-soft text-safe-ink"
          value={stats.donors}
          label="Donors"
          href={role === 'admin' ? '/dashboard/all-users' : undefined}
        />
        <StatCard icon={Wallet} color="bg-wait-soft text-wait-ink" value={taka(stats.totalFunding)} label="Total funding" href="/funding" />
        <StatCard icon={Droplet} color="bg-rose text-rose-ink" value={stats.requests} label="Donation requests" href={ALL_REQUESTS} />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
        <RequestsChart chart={stats.chart} />
        <Card className="p-5 md:p-6.5">
          <h2 className="title text-[19px]">Requests by status</h2>
          <p className="text-sm text-slate">{stats.requests} in total</p>
          <ul className="mt-6 grid gap-4.5">
            {STATUSES.map((status) => (
              <li key={status}>
                <Link href={`${ALL_REQUESTS}?status=${status}`} className="group block min-h-11">
                  <span className="mb-2 flex justify-between">
                    <span className="underline-offset-4 group-hover:underline">{STATUS_LABEL[status]}</span>
                    <strong>{stats.byStatus[status]}</strong>
                  </span>
                  <span
                    className={cn('block h-2.5 rounded-r', BAR[status])}
                    style={{ width: `${(stats.byStatus[status] / most) * 100}%` }}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
