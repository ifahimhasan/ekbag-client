import { CloudOff, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Button } from './button';
import { Card } from './card';

interface EmptyProps {
  icon: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, text, children, className }: EmptyProps) {
  return (
    <Card className={cn('flex flex-col items-center gap-3.5 px-6 py-14 text-center', className)}>
      <Icon size={30} className="text-slate" aria-hidden />
      <h2 className="title">{title}</h2>
      <p className="max-w-[46ch] text-slate">{text}</p>
      {children && <div className="flex flex-wrap justify-center gap-2.5">{children}</div>}
    </Card>
  );
}

export const ErrorState = ({ error, onRetry }: { error: unknown; onRetry: () => void }) => (
  <EmptyState icon={CloudOff} title="This did not load" text={errorMessage(error)}>
    <Button variant="outline" onClick={onRetry}>
      Try again
    </Button>
  </EmptyState>
);

export const Skeleton = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn('animate-pulse rounded-[20px] bg-[#e9ebef]', className)} />
);
