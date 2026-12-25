'use client';

import { DropdownMenu as Primitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DropdownMenu({ trigger, children, className }: Props) {
  return (
    <Primitive.Root modal={false}>
      <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className={cn('z-40 w-50 animate-fade rounded-[18px] border border-line bg-white p-1.5 shadow-pop', className)}
        >
          {children}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

export function MenuItem({ className, ...props }: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className={cn(
        'flex min-h-11 cursor-pointer items-center gap-2.75 rounded-[10px] px-3 font-medium outline-none data-highlighted:bg-fog',
        className,
      )}
      {...props}
    />
  );
}
