'use client';

import { Ban, CircleCheck, EllipsisVertical, HandHeart, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { capital } from '@/lib/format';
import { useSetUserRole, useSetUserStatus, useUsers } from '@/lib/queries';
import type { User } from '@/lib/types';
import { useFilter } from '@/lib/use-filter';
import { cn } from '@/lib/utils';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { DropdownMenu, MenuItem } from '../ui/dropdown-menu';
import { Pagination } from '../ui/pagination';
import { Pill } from '../ui/pill';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { FilterChips } from './filter-chips';

const OPTIONS = [
  ['all', 'All'],
  ['active', 'Active'],
  ['blocked', 'Blocked'],
] as const;

const UserStatus = ({ status }: { status: User['status'] }) => (
  <Pill tone={status === 'active' ? 'safe' : 'grey'}>{capital(status)}</Pill>
);

export function UserTable({ myId }: { myId: string }) {
  const { status, page, setStatus: setFilter, setPage } = useFilter(['active', 'blocked']);
  const { data, error, refetch, isPlaceholderData } = useUsers({ page, limit: 8, status });
  const setStatus = useSetUserStatus();
  const setRole = useSetUserRole();
  const [asking, setAsking] = useState<{ kind: 'block' | 'admin'; user: User } | null>(null);
  const close = () => setAsking(null);

  const menu = (user: User) =>
    user.id === myId ? (
      <span className="text-sm text-slate">You</span>
    ) : (
      <DropdownMenu
        trigger={
          <Button variant="ghost" size="icon" aria-label={`Actions for ${user.name}`}>
            <EllipsisVertical size={20} aria-hidden />
          </Button>
        }
      >
        {user.status === 'active' ? (
          <MenuItem className="text-act-dark" onSelect={() => setAsking({ kind: 'block', user })}>
            <Ban size={18} aria-hidden />
            Block
          </MenuItem>
        ) : (
          <MenuItem onSelect={() => setStatus.mutate({ id: user.id, status: 'active', name: user.name })}>
            <CircleCheck size={18} aria-hidden />
            Unblock
          </MenuItem>
        )}
        {user.role === 'donor' && (
          <MenuItem onSelect={() => setRole.mutate({ id: user.id, role: 'volunteer', name: user.name })}>
            <HandHeart size={18} aria-hidden />
            Make volunteer
          </MenuItem>
        )}
        {user.role !== 'admin' && (
          <MenuItem onSelect={() => setAsking({ kind: 'admin', user })}>
            <ShieldCheck size={18} aria-hidden />
            Make admin
          </MenuItem>
        )}
      </DropdownMenu>
    );

  return (
    <>
      <FilterChips label="Status" options={OPTIONS} counts={data?.counts} value={status ?? 'all'} onChange={setFilter} />
      {error && !data ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : !data ? (
        <Skeleton className="h-140" />
      ) : data.items.length === 0 ? (
        <EmptyState icon={Users} title="No one here" text="No account fits this filter." />
      ) : (
        <div className={cn('transition-opacity', isPlaceholderData && 'opacity-60')}>
          <Card className="overflow-hidden max-md:hidden">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((user) => (
                  <tr key={user.id}>
                    <th scope="row">
                      <span className="flex items-center gap-3.25">
                        <Avatar name={user.name} image={user.image} className="size-10.5" />
                        <span className="font-semibold">{user.name}</span>
                      </span>
                    </th>
                    <td className="break-all text-slate">{user.email}</td>
                    <td>{capital(user.role)}</td>
                    <td>
                      <UserStatus status={user.status} />
                    </td>
                    <td className="text-right">{menu(user)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <ul className="grid gap-3 md:hidden">
            {data.items.map((user) => (
              <li key={user.id}>
                <Card className="flex items-center gap-3 p-4">
                  <Avatar name={user.name} image={user.image} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm break-all text-slate">{user.email}</p>
                    <p className="mt-1.75 flex items-center gap-2 text-sm">
                      <UserStatus status={user.status} />
                      {capital(user.role)}
                    </p>
                  </div>
                  {menu(user)}
                </Card>
              </li>
            ))}
          </ul>
          <Pagination {...data} onChange={setPage} />
        </div>
      )}
      <ConfirmDialog
        open={asking?.kind === 'block'}
        onClose={close}
        onConfirm={() =>
          asking && setStatus.mutate({ id: asking.user.id, status: 'blocked', name: asking.user.name }, { onSettled: close })
        }
        loading={setStatus.isPending}
        title={`Block ${asking?.user.name}?`}
        description="They will not be able to create donation requests until you unblock them."
        confirmLabel="Block user"
      />
      <ConfirmDialog
        open={asking?.kind === 'admin'}
        onClose={close}
        onConfirm={() => asking && setRole.mutate({ id: asking.user.id, role: 'admin', name: asking.user.name }, { onSettled: close })}
        loading={setRole.isPending}
        title={`Make ${asking?.user.name} an admin?`}
        description="Admins can block users, change roles and manage every request."
        confirmLabel="Make admin"
      />
    </>
  );
}
