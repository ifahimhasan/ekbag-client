import { CircleAlert, CircleCheck, Info, type LucideIcon, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const TONES: Record<string, [string, LucideIcon]> = {
  help: ['bg-help-soft text-help-ink', Info],
  safe: ['bg-safe-soft text-safe-ink', CircleCheck],
  privacy: ['bg-safe-soft text-safe-ink', ShieldCheck],
  wait: ['bg-wait-soft text-wait-ink', CircleAlert],
};

interface Props {
  tone: 'help' | 'safe' | 'privacy' | 'wait';
  children: ReactNode;
  alert?: boolean;
  className?: string;
}

export function Note({ tone, children, alert, className }: Props) {
  const [classes, Icon] = TONES[tone]!;
  return (
    <div
      role={alert ? 'alert' : undefined}
      className={cn('flex items-start gap-2.5 rounded-[14px] px-3.5 py-3 text-[15px] leading-snug', classes, className)}
    >
      <Icon size={19} className="mt-0.5 shrink-0" aria-hidden />
      <div className="min-w-0 wrap-anywhere">{children}</div>
    </div>
  );
}
