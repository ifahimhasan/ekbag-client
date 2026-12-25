import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Chip({ selected, className, ...props }: ComponentProps<'button'> & { selected?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'min-h-11 min-w-13 rounded-xl border border-edge bg-white px-3.5 font-semibold whitespace-nowrap transition hover:border-ink',
        selected && 'border-ink bg-ink text-white',
        className,
      )}
      {...props}
    />
  );
}

interface GroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function ChipGroup<T extends string>({ label, options, value, onChange, className }: GroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((option) => (
        <Chip key={option} selected={option === value} onClick={() => onChange(option)}>
          {option}
        </Chip>
      ))}
    </div>
  );
}
