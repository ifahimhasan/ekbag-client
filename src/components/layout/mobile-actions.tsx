import type { ReactNode } from 'react';

/** Keeps the main action under the thumb on a phone. */
export const MobileActions = ({ children }: { children: ReactNode }) => (
  <div className="sticky bottom-0 z-20 flex items-center gap-2.5 border-t border-line bg-white px-3.5 py-2.5 md:hidden [&>*]:flex-1">
    {children}
  </div>
);
