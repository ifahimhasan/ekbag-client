'use client';

import { X } from 'lucide-react';
import { Dialog as Primitive } from 'radix-ui';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function Dialog({ open, onOpenChange, title, description, children, className }: Props) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="fixed inset-0 z-50 grid animate-fade place-items-center overflow-y-auto bg-[rgb(22_8_12/.58)] p-5">
          <Primitive.Content
            className={cn(
              'relative w-full max-w-120 animate-rise rounded-[26px] bg-white p-6 shadow-dialog outline-none md:p-7.5',
              className,
            )}
            {...(description ? {} : { 'aria-describedby': undefined })}
          >
            <Primitive.Title className="pr-10 text-[27px] leading-tight font-semibold tracking-tight">{title}</Primitive.Title>
            {description && <Primitive.Description className="mt-2 text-slate">{description}</Primitive.Description>}
            <Primitive.Close
              aria-label="Close"
              className="absolute top-5 right-5 grid size-11 place-items-center rounded-xl hover:bg-fog"
            >
              <X size={21} aria-hidden />
            </Primitive.Close>
            {children}
          </Primitive.Content>
        </Primitive.Overlay>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

export const DialogActions = ({ children }: { children: ReactNode }) => (
  <div className="mt-6 flex flex-wrap justify-end gap-2.5 max-md:*:flex-auto max-md:*:px-3.5">{children}</div>
);
