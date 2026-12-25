import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-transparent font-semibold whitespace-nowrap transition active:scale-[.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        /** The one next step on a screen */
        primary: 'bg-act text-white shadow-act hover:bg-act-dark',
        outline: 'border-edge bg-white hover:border-[#a9b0bc] hover:bg-fog',
        white: 'bg-white text-rose-ink hover:bg-rose',
        safe: 'bg-safe text-white hover:bg-safe-ink',
        help: 'bg-help text-white hover:bg-help-ink',
        ghost: 'hover:bg-fog',
        danger: 'text-act hover:bg-rose',
      },
      size: {
        md: 'min-h-12.5 px-5.5',
        sm: 'min-h-11 px-4 text-[15px]',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type Props = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean; loading?: boolean };

export function Button({ className, variant, size, asChild, loading, children, disabled, type, ...props }: Props) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button type={type ?? 'button'} className={classes} disabled={disabled || loading} aria-busy={loading} {...props}>
      {loading && <LoaderCircle size={18} className="animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
