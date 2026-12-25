'use client';

import { Button } from './button';
import { Dialog, DialogActions } from './dialog';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  loading?: boolean;
}

/** Asks before anything that is hard to take back. */
export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel, cancelLabel, loading }: Props) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()} title={title} description={description}>
      <DialogActions>
        <Button variant="outline" onClick={onClose}>
          {cancelLabel ?? 'Cancel'}
        </Button>
        <Button onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
