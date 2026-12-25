'use client';

import { useQueryClient } from '@tanstack/react-query';
import { CircleCheck } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { firstName, taka } from '@/lib/format';
import { FUND_AMOUNTS, MAX_FUND, MIN_FUND } from '@/lib/funding';
import { Button } from '../ui/button';
import { Chip } from '../ui/chip';
import { Dialog, DialogActions } from '../ui/dialog';
import { InputField } from '../ui/field';
import { CardPayment } from './card-payment';

interface Props {
  name: string;
  initialAmount: number;
  onClose: () => void;
}

/** Three steps: choose an amount, pay by card, thank you. */
export function GiveFundDialog({ name, initialAmount, onClose }: Props) {
  const client = useQueryClient();
  const [step, setStep] = useState<'amount' | 'card'>('amount');
  const [typed, setTyped] = useState(String(initialAmount));
  const [error, setError] = useState('');
  const [total, setTotal] = useState<number | null>(null);
  const amount = Number(typed);

  function next(event: FormEvent) {
    event.preventDefault();
    if (!Number.isInteger(amount) || amount < MIN_FUND) return setError(`The smallest amount is ${taka(MIN_FUND)}, in whole taka`);
    if (amount > MAX_FUND) return setError(`The largest amount is ${taka(MAX_FUND)}`);
    setStep('card');
  }

  function paid(totalAmount: number) {
    setTotal(totalAmount);
    client.invalidateQueries({ queryKey: ['fundings'] });
    client.invalidateQueries({ queryKey: ['stats'] });
  }

  const close = (open: boolean) => !open && onClose();

  if (total !== null) {
    return (
      <Dialog
        open
        onOpenChange={close}
        title={`Thank you, ${firstName(name)}`}
        description={`Your ${taka(amount)} is in. It now shows in the funding list.`}
      >
        <p className="mt-5.5 flex items-center gap-3.5 rounded-2xl bg-safe-soft p-4.5 text-lg font-semibold text-safe-ink">
          <CircleCheck size={26} aria-hidden />
          Total funds: {taka(total)}
        </p>
        <DialogActions>
          <Button onClick={onClose}>See the list</Button>
        </DialogActions>
      </Dialog>
    );
  }

  if (step === 'card') {
    return (
      <Dialog open onOpenChange={close} title={`Pay ${taka(amount)}`}>
        <CardPayment amount={amount} name={name} onBack={() => setStep('amount')} onPaid={paid} />
      </Dialog>
    );
  }

  return (
    <Dialog open onOpenChange={close} title="Give fund" description="Choose an amount in taka.">
      <form onSubmit={next} noValidate>
        <div role="group" aria-label="Amount" className="mt-5.5 mb-4 grid grid-cols-2 gap-2.5">
          {FUND_AMOUNTS.map((value) => (
            <Chip
              key={value}
              selected={value === amount}
              onClick={() => {
                setTyped(String(value));
                setError('');
              }}
              className="min-h-14.5 text-[19px]"
            >
              {taka(value)}
            </Chip>
          ))}
        </div>
        <InputField
          label="Or type another amount"
          type="number"
          inputMode="numeric"
          min={MIN_FUND}
          value={typed}
          error={error}
          onChange={(event) => {
            setTyped(event.target.value);
            setError('');
          }}
        />
        <DialogActions>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{amount > 0 ? `Continue with ${taka(amount)}` : 'Continue'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
