import type { ComponentProps } from 'react';
import { STATUS_LABEL } from '@/lib/format';
import type { Status } from '@/lib/types';
import { cn } from '@/lib/utils';

const TONES = {
  wait: 'bg-wait-soft text-wait-ink',
  help: 'bg-help-soft text-help',
  safe: 'bg-safe-soft text-safe',
  grey: 'bg-line text-[#414957]',
  quiet: 'bg-[#eef0f3] text-slate',
};

export type Tone = keyof typeof TONES;

export function Pill({ tone, className, ...props }: ComponentProps<'span'> & { tone: Tone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.75 py-1 text-sm font-semibold whitespace-nowrap',
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

export const STATUS_TONE: Record<Status, Tone> = { pending: 'wait', inprogress: 'help', done: 'safe', canceled: 'grey' };

export const StatusPill = ({ status }: { status: Status }) => (
  <Pill tone={STATUS_TONE[status]}>{STATUS_LABEL[status]}</Pill>
);
