import type { ReactNode } from 'react';

export const PageHeading = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div>
    <h1 className="heading">{title}</h1>
    {children && <p className="lead">{children}</p>}
  </div>
);
