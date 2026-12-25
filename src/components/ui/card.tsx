import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('rounded-[20px] border border-line bg-white shadow-card', className)} {...props} />;
}

/** Cards that lead somewhere rise a little under the pointer. */
export const liftClass =
  'transition duration-200 hover:-translate-y-0.5 hover:border-[#c9ced7] hover:shadow-lift focus-within:border-[#c9ced7]';
