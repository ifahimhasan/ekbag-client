'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { formatDayMonth, formatMonth, formatWeekday, plural } from '@/lib/format';
import type { Stats } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';
import { Chip } from '../ui/chip';

const PERIODS = {
  daily: { label: 'Daily', tick: formatWeekday, name: (from: string) => `${formatWeekday(from)}, ${formatDayMonth(from)}` },
  weekly: { label: 'Weekly', tick: formatDayMonth, name: (from: string) => `Week of ${formatDayMonth(from)}` },
  monthly: { label: 'Monthly', tick: formatMonth, name: (from: string) => `${formatMonth(from)} ${from.slice(0, 4)}` },
};
type Period = keyof typeof PERIODS;

/** The next even number that is easy to read on an axis. */
function niceMax(value: number) {
  const step = 10 ** Math.floor(Math.log10(Math.max(value, 1)));
  return Math.max(2, [1, 2, 4, 6, 8, 10].map((n) => n * step).find((n) => n >= value && n % 2 === 0) ?? value);
}

export function RequestsChart({ chart }: { chart: Stats['chart'] }) {
  const [period, setPeriod] = useState<Period>('weekly');
  const [picked, setPicked] = useState<number | null>(null);
  const buckets = chart[period];
  const { tick, name } = PERIODS[period];
  const max = niceMax(Math.max(...buckets.map((bucket) => bucket.count)));
  const active = picked ?? buckets.length - 1;
  const current = buckets[active]!;

  return (
    <Card className="p-5 md:p-6.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="title text-[19px]">Donation requests over time</h2>
          <p aria-live="polite" className="text-sm text-slate">
            {name(current.from)}: {plural(current.count, 'request', 'requests')}
          </p>
        </div>
        <div role="group" aria-label="Period" className="flex gap-1.5">
          {(Object.keys(PERIODS) as Period[]).map((key) => (
            <Chip
              key={key}
              selected={key === period}
              onClick={() => {
                setPeriod(key);
                setPicked(null);
              }}
            >
              {PERIODS[key].label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-[26px_1fr] gap-2" onMouseLeave={() => setPicked(null)}>
        <div aria-hidden className="-my-[7px] flex h-53.5 flex-col justify-between text-right text-sm leading-none text-slate">
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div className="flex h-50 border-b border-[#a9b0bc] bg-[linear-gradient(var(--color-line),var(--color-line)),linear-gradient(var(--color-line),var(--color-line))] bg-[length:100%_1px] bg-[position:0_0,0_50%] bg-no-repeat">
          {buckets.map((bucket, index) => (
            <button
              key={`${period}${bucket.from}`}
              type="button"
              aria-label={`${name(bucket.from)}: ${plural(bucket.count, 'request', 'requests')}`}
              onMouseEnter={() => setPicked(index)}
              onFocus={() => setPicked(index)}
              onClick={() => setPicked(index)}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.25"
            >
              <span className="text-sm leading-none font-semibold">{index === active ? bucket.count : ''}</span>
              <motion.span
                className={cn('block w-[min(24px,62%)] rounded-t transition-colors', index === active ? 'bg-act' : 'bg-[#e7a3ae]')}
                initial={{ height: 0 }}
                animate={{ height: `${(bucket.count / max) * 88}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </button>
          ))}
        </div>
        <span />
        <div aria-hidden className="flex text-[13px] whitespace-nowrap text-slate">
          {buckets.map((bucket, index) => (
            <span
              key={bucket.from}
              className={cn('flex flex-1 justify-center', buckets.length > 7 && index % 2 === 0 && 'max-sm:invisible')}
            >
              {tick(bucket.from)}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
