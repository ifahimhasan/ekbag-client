import { CirclePlus, ClipboardList, LayoutDashboard, List, type LucideIcon, UserRound, Users, Wallet } from 'lucide-react';
import type { Role } from '@/lib/types';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const EVERYONE: Role[] = ['donor', 'volunteer', 'admin'];

const ITEMS: (NavItem & { roles: Role[] })[] = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, roles: EVERYONE },
  { href: '/dashboard/my-donation-requests', label: 'My requests', icon: ClipboardList, roles: EVERYONE },
  { href: '/dashboard/create-donation-request', label: 'Create request', icon: CirclePlus, roles: EVERYONE },
  { href: '/dashboard/all-blood-donation-request', label: 'All requests', icon: List, roles: ['volunteer', 'admin'] },
  { href: '/dashboard/all-users', label: 'All users', icon: Users, roles: ['admin'] },
  { href: '/funding', label: 'Funding', icon: Wallet, roles: EVERYONE },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound, roles: EVERYONE },
];

export const navItemsFor = (role: Role): NavItem[] => ITEMS.filter((item) => item.roles.includes(role));
