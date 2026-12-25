'use client';

import { ClipboardList, House, LayoutDashboard, LogOut, Menu, Plus, UserRound, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog } from 'radix-ui';
import { useState } from 'react';
import { logOut } from '@/lib/auth-client';
import { capital } from '@/lib/format';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar } from '../ui/avatar';
import { navItemsFor } from './nav-items';

const tabClass = 'flex min-h-13 flex-col items-center justify-center gap-0.75 text-[13px] font-medium text-slate';
const rowClass = 'flex min-h-12.5 w-full items-center gap-3.5 rounded-xl px-3 font-medium';

function MoreMenu({ user }: { user: User }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  return (
    <Dialog.Root open={openOn === pathname} onOpenChange={(open) => setOpenOn(open ? pathname : null)}>
      <Dialog.Trigger className={tabClass}>
        <Menu size={22} aria-hidden />
        More
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fade bg-[rgb(22_8_12/.58)] md:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] animate-rise overflow-y-auto rounded-t-[26px] bg-white px-4.5 py-5.5 outline-none md:hidden"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="mb-2.5 flex items-center gap-3">
            <Avatar name={user.name} image={user.image} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="text-sm text-slate">{capital(user.role)}</p>
            </div>
            <Dialog.Close aria-label="Close" className="grid size-11 place-items-center rounded-xl hover:bg-fog">
              <X size={21} aria-hidden />
            </Dialog.Close>
          </div>
          <nav aria-label="All pages">
            {navItemsFor(user.role).map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpenOn(null)}
                aria-current={pathname === href ? 'page' : undefined}
                className={cn(rowClass, pathname === href && 'bg-rose text-rose-ink')}
              >
                <Icon size={20} aria-hidden />
                {label}
              </Link>
            ))}
            <Link href="/" className={rowClass}>
              <House size={20} aria-hidden />
              Back to the site
            </Link>
            <button type="button" onClick={logOut} className={rowClass}>
              <LogOut size={20} aria-hidden />
              Log out
            </button>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function BottomNav({ user }: { user: User }) {
  const pathname = usePathname();
  const requests = user.role === 'donor' ? '/dashboard/my-donation-requests' : '/dashboard/all-blood-donation-request';
  const tab = (href: string) => ({
    href,
    'aria-current': pathname === href ? ('page' as const) : undefined,
    className: cn(tabClass, pathname === href && 'font-semibold text-act-dark'),
  });
  return (
    <nav
      aria-label="Dashboard shortcuts"
      className="sticky bottom-0 z-20 grid grid-cols-5 border-t border-line bg-white px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] md:hidden"
    >
      <Link {...tab('/dashboard')}>
        <LayoutDashboard size={22} aria-hidden />
        Overview
      </Link>
      <Link {...tab(requests)}>
        <ClipboardList size={22} aria-hidden />
        Requests
      </Link>
      <Link href="/dashboard/create-donation-request" aria-label="Create request" className={tabClass}>
        <span className="grid size-12 place-items-center rounded-full bg-act text-white">
          <Plus size={24} aria-hidden />
        </span>
      </Link>
      <Link {...tab('/dashboard/profile')}>
        <UserRound size={22} aria-hidden />
        Profile
      </Link>
      <MoreMenu user={user} />
    </nav>
  );
}
