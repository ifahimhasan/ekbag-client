'use client';

import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logOut } from '@/lib/auth-client';
import { capital } from '@/lib/format';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Logo } from '../layout/logo';
import { Avatar } from '../ui/avatar';
import { navItemsFor } from './nav-items';

const itemClass =
  'flex min-h-11.5 w-full items-center gap-3 rounded-xl px-3 font-medium text-wine-text transition hover:bg-wine-light hover:text-white max-lg:justify-center max-lg:px-0';

/** Full menu on a computer, icons only on a tablet. Phones get BottomNav instead. */
export function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();
  return (
    <aside className="bg-wine px-3.5 text-white max-md:hidden">
      <div className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto py-6">
        <Logo inverted className="px-2.5 pt-1 pb-6.5 max-lg:justify-center max-lg:px-0" nameClassName="max-lg:hidden" />
        <nav aria-label="Dashboard" className="grid gap-1">
          {navItemsFor(user.role).map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn(itemClass, pathname === href && 'bg-white text-rose-ink hover:bg-white hover:text-rose-ink')}
            >
              <Icon size={20} className="shrink-0" aria-hidden />
              <span className="max-lg:hidden">{label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-7 grid gap-3 border-t border-wine-line pt-5">
          <div className="flex items-center gap-3 px-1.5 max-lg:justify-center max-lg:px-0">
            <Avatar name={user.name} image={user.image} className="size-10 bg-white text-rose-ink" />
            <div className="min-w-0 max-lg:hidden">
              <p className="truncate leading-tight font-semibold">{user.name}</p>
              <p className="text-sm text-wine-text">{capital(user.role)}</p>
            </div>
          </div>
          <button type="button" onClick={logOut} aria-label="Log out" title="Log out" className={itemClass}>
            <LogOut size={20} className="shrink-0" aria-hidden />
            <span className="max-lg:hidden">Log out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
