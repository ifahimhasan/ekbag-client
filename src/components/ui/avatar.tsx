'use client';

import { Avatar as Primitive } from 'radix-ui';
import { initials } from '@/lib/format';
import { cn } from '@/lib/utils';

export function Avatar({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  return (
    <Primitive.Root
      className={cn(
        'inline-grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-safe-soft text-[15px] font-semibold text-safe-ink',
        className,
      )}
    >
      {image && <Primitive.Image src={image} alt="" className="size-full object-cover" />}
      <Primitive.Fallback aria-hidden>{initials(name)}</Primitive.Fallback>
    </Primitive.Root>
  );
}
