'use client';

import type { FormEvent } from 'react';
import { formatDate, formatTime } from '@/lib/format';
import { useDonate } from '@/lib/queries';
import type { RequestDetails, User } from '@/lib/types';
import { Button } from '../ui/button';
import { Dialog, DialogActions } from '../ui/dialog';
import { InputField } from '../ui/field';
import { Note } from '../ui/note';

interface Props {
  request: RequestDetails;
  user: User;
  open: boolean;
  onClose: () => void;
}

export function DonateDialog({ request, user, open, onClose }: Props) {
  const donate = useDonate();

  function confirm(event: FormEvent) {
    event.preventDefault();
    donate.mutate(request.id, { onSettled: onClose });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title="Confirm your donation"
      description={`${request.recipientName} needs ${request.bloodGroup} blood on ${formatDate(request.donationDate)} at ${formatTime(request.donationTime)}, ${request.hospital}.`}
    >
      <form onSubmit={confirm} className="mt-5.5 grid gap-4">
        <InputField label="Donor name" value={user.name} locked />
        <InputField label="Donor email" value={user.email} locked />
        <Note tone="help">{request.requesterName} will get your name and email.</Note>
        <DialogActions>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={donate.isPending}>
            Confirm donation
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
