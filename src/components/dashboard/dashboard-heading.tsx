import { Plus } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Button } from '../ui/button';

interface Props {
  title: string;
  children?: ReactNode;
  /** Shows the "Create request" button */
  create?: boolean;
}

export const DashboardHeading = ({ title, children, create }: Props) => (
  <div className="mb-6.5 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="heading-sm">{title}</h1>
      {children && <p className="mt-1.5 text-[17px] text-slate">{children}</p>}
    </div>
    {create && (
      <Button asChild className="max-md:w-full">
        <Link href="/dashboard/create-donation-request">
          <Plus size={18} aria-hidden />
          Create request
        </Link>
      </Button>
    )}
  </div>
);
