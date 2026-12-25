'use client';

import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { logOut } from '@/lib/auth-client';
import { firstName } from '@/lib/format';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { DropdownMenu, MenuItem } from '../ui/dropdown-menu';
import { Logo } from './logo';

export function Header({ user }: { user: User | null }) {
  const pathname = usePathname();
  // Remembering the page closes the phone menu by itself after a click on a link.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const links = [
    { href: '/donation-requests', label: 'Donation requests' },
    ...(user ? [{ href: '/funding', label: 'Funding' }] : []),
  ];
  const linkClass = (href: string) =>
    cn('underline-offset-4 hover:underline', pathname.startsWith(href) && 'text-act-dark underline');

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="page flex min-h-18 items-center gap-7">
        <Logo className="mr-auto" />

        <nav aria-label="Main" className="hidden items-center gap-7 font-medium md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <DropdownMenu
              trigger={
                <button type="button" className="group flex min-h-11 items-center gap-2.25 font-semibold">
                  <Avatar name={user.name} image={user.image} className="size-10" />
                  {firstName(user.name)}
                  <ChevronDown size={17} className="transition group-data-[state=open]:rotate-180" aria-hidden />
                </button>
              }
            >
              <MenuItem asChild>
                <Link href="/dashboard">
                  <LayoutDashboard size={18} aria-hidden />
                  Dashboard
                </Link>
              </MenuItem>
              <MenuItem onSelect={logOut}>
                <LogOut size={18} aria-hidden />
                Log out
              </MenuItem>
            </DropdownMenu>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Log in</Link>
            </Button>
          )}
        </nav>

        <button
          type="button"
          className="grid size-11.5 place-items-center rounded-xl border border-line md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="page grid animate-fade pb-4.5 text-lg font-semibold md:hidden">
          {user && (
            <Link href="/dashboard/profile" className="mb-2 flex items-center gap-3 rounded-2xl bg-fog p-3">
              <Avatar name={user.name} image={user.image} />
              <span>
                <span className="block leading-tight">{user.name}</span>
                <span className="block text-sm font-normal text-slate">{user.email}</span>
              </span>
            </Link>
          )}
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-3">
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/dashboard" className="py-3">
                Dashboard
              </Link>
              <Button variant="outline" onClick={logOut} className="mt-1">
                <LogOut size={18} aria-hidden />
                Log out
              </Button>
            </>
          ) : (
            <Button asChild variant="outline" className="mt-1">
              <Link href="/login">Log in</Link>
            </Button>
          )}
        </nav>
      )}
    </header>
  );
}
