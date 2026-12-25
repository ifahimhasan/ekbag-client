import type { ReactNode } from 'react';

export const Fieldset = ({ legend, children }: { legend: string; children: ReactNode }) => (
  <fieldset>
    <legend className="mb-3.5 text-[19px] font-semibold tracking-tight">{legend}</legend>
    {children}
  </fieldset>
);
