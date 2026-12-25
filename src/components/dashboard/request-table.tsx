'use client';

import { Calendar, Check, Eye, Pencil, Trash2, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useState } from 'react';
import { formatDate, formatTime, STATUS_LABEL } from '@/lib/format';
import { useDeleteRequest, useSetRequestStatus } from '@/lib/queries';
import { type RequestRow, STATUSES, type Status } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { SelectControl } from '../ui/field';
import { GroupBadge } from '../ui/group-badge';
import { StatusPill } from '../ui/pill';

const STATUS_COLOR: Record<Status, string> = {
  pending: 'text-wait-ink',
  inprogress: 'text-help',
  done: 'text-safe',
  canceled: 'text-[#414957]',
};

interface Props {
  rows: RequestRow[];
  /** manage: close, edit and delete. status: a volunteer, who can only change the status. */
  mode: 'manage' | 'status';
  className?: string;
}

/** A table on a computer, cards on smaller screens. */
export function RequestTable({ rows, mode, className }: Props) {
  const setStatus = useSetRequestStatus();
  const remove = useDeleteRequest();
  const [removing, setRemoving] = useState<RequestRow | null>(null);

  const change = (row: RequestRow, status: Status) => setStatus.mutate({ id: row.id, status, name: row.recipientName });
  const busy = (row: RequestRow) => setStatus.isPending && setStatus.variables.id === row.id;

  const status = (row: RequestRow) =>
    mode === 'manage' ? (
      <StatusPill status={row.status} />
    ) : (
      <SelectControl
        aria-label={`Status of ${row.recipientName}`}
        value={busy(row) ? setStatus.variables!.status : row.status}
        disabled={busy(row)}
        onChange={(event) => change(row, event.target.value as Status)}
        className={cn('min-h-11 w-37 py-2 font-semibold', STATUS_COLOR[row.status])}
      >
        {STATUSES.map((option) => (
          <option key={option} value={option}>
            {STATUS_LABEL[option]}
          </option>
        ))}
      </SelectControl>
    );

  const actions = (row: RequestRow) => (
    <div className="flex flex-wrap justify-end gap-0.5">
      {mode === 'manage' && row.status === 'inprogress' && (
        <>
          <Button variant="safe" size="sm" disabled={busy(row)} onClick={() => change(row, 'done')} className="gap-1.5 px-3">
            <Check size={17} aria-hidden />
            Done
          </Button>
          <Button variant="outline" size="sm" disabled={busy(row)} onClick={() => change(row, 'canceled')} className="mx-1 px-3">
            Cancel
          </Button>
        </>
      )}
      <Button asChild variant="ghost" size="icon">
        <Link href={`/donation-requests/${row.id}`} aria-label={`View ${row.recipientName}`} title="View">
          <Eye size={19} aria-hidden />
        </Link>
      </Button>
      {mode === 'manage' && (
        <>
          <Button asChild variant="ghost" size="icon">
            <Link href={`/dashboard/edit-donation-request/${row.id}`} aria-label={`Edit ${row.recipientName}`} title="Edit">
              <Pencil size={18} aria-hidden />
            </Link>
          </Button>
          <Button variant="danger" size="icon" aria-label={`Delete ${row.recipientName}`} title="Delete" onClick={() => setRemoving(row)}>
            <Trash2 size={18} aria-hidden />
          </Button>
        </>
      )}
    </div>
  );

  const donor = (row: RequestRow): ReactNode =>
    row.donor ? (
      <>
        <span className="font-semibold">{row.donor.name}</span>
        {row.donor.email && <span className="block text-sm [overflow-wrap:anywhere] text-slate">{row.donor.email}</span>}
      </>
    ) : (
      <span className="text-sm text-slate">{row.status === 'pending' ? 'None yet' : 'None'}</span>
    );

  return (
    <div className={className}>
      <Card className="overflow-hidden max-lg:hidden">
        <table className="data-table table-fixed">
          <thead>
            <tr>
              <th scope="col" className="w-[24%]">
                Recipient
              </th>
              <th scope="col" className="w-[14%]">
                Date and time
              </th>
              <th scope="col" className={mode === 'manage' ? 'w-[13%]' : 'w-[20%]'}>
                Status
              </th>
              <th scope="col" className="w-[25%]">
                Donor
              </th>
              <th scope="col" className="text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">
                  <span className="flex items-center gap-3.25">
                    <GroupBadge group={row.bloodGroup} className="size-11 rounded-xl text-base" />
                    <span className="min-w-0">
                      <span className="block font-semibold break-words">{row.recipientName}</span>
                      <span className="block text-sm text-slate">
                        {row.upazila}, {row.district}
                      </span>
                    </span>
                  </span>
                </th>
                <td>
                  {formatDate(row.donationDate)}
                  <span className="block text-sm text-slate">{formatTime(row.donationTime)}</span>
                </td>
                <td>{status(row)}</td>
                <td>{donor(row)}</td>
                <td>{actions(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <ul className="grid gap-3.5 md:grid-cols-2 lg:hidden">
        {rows.map((row) => (
          <li key={row.id}>
            <Card className="flex h-full flex-col p-4.5">
              <div className="flex items-center gap-3.25">
                <GroupBadge group={row.bloodGroup} className="size-12 rounded-[13px] text-[17px]" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold break-words">{row.recipientName}</p>
                  <p className="text-sm text-slate">
                    {row.upazila}, {row.district}
                  </p>
                </div>
                {mode === 'manage' && status(row)}
              </div>
              <p className="mt-3.5 flex items-center gap-2 text-sm text-slate">
                <Calendar size={16} aria-hidden />
                {formatDate(row.donationDate)}, {formatTime(row.donationTime)}
              </p>
              {row.donor && (
                <div className="mt-3 flex items-start gap-2.5 rounded-[14px] bg-help-soft px-3.5 py-3 text-[15px] leading-snug">
                  <UserCheck size={18} className="mt-0.5 shrink-0 text-help" aria-hidden />
                  <div className="min-w-0">{donor(row)}</div>
                </div>
              )}
              <div className="mt-auto pt-3">
                <div className="flex items-center justify-between border-t border-line pt-2">
                  <div>{mode === 'status' && status(row)}</div>
                  {actions(row)}
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        onConfirm={() => remove.mutate(removing!.id, { onSettled: () => setRemoving(null) })}
        loading={remove.isPending}
        title="Delete this request?"
        description={`The request for ${removing?.recipientName ?? ''} will be removed. You cannot undo this.`}
        confirmLabel="Delete request"
        cancelLabel="Keep it"
      />
    </div>
  );
}
