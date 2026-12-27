'use client';

import { CardCvcElement, CardExpiryElement, CardNumberElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js/pure';
import type { Stripe, StripeElementStyle, StripeError } from '@stripe/stripe-js';
import { Lock } from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { api, errorMessage } from '@/lib/api';
import { taka } from '@/lib/format';
import { Button } from '../ui/button';
import { DialogActions } from '../ui/dialog';
import { Note } from '../ui/note';
import { Skeleton } from '../ui/states';

const KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
let stripePromise: ReturnType<typeof loadStripe> | undefined;
/** Loads Stripe only when someone is about to pay. */
const getStripe = () =>
  (stripePromise ??= loadStripe(KEY!).catch((error) => {
    stripePromise = undefined; // so that the next try loads it again
    throw error;
  }));

const style: StripeElementStyle = {
  base: { fontSize: '16px', color: '#161a23', '::placeholder': { color: '#6b7382' } },
  invalid: { color: '#b01630' },
};

/** A visitor can fix a card or a field. Anything else is ours to fix, so the details go to the console. */
function paymentMessage(error: StripeError) {
  if (error.type === 'card_error' || error.type === 'validation_error') return error.message ?? 'The card was not accepted';
  console.error('Stripe:', error.type, error.message);
  if (error.type === 'invalid_request_error' || error.type === 'authentication_error') {
    return 'Card payments are not set up correctly on this website. Your card was not charged.';
  }
  return 'Stripe could not finish the payment. Please try again in a moment.';
}

/** Stripe draws the input itself, so it needs a frame that looks like our own fields. */
const CardField = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="grid gap-1.5">
    <span className="text-sm font-semibold">{label}</span>
    <div className="min-h-12.5 rounded-xl border border-[#bfc5cf] px-3.5 py-3.75 has-[.StripeElement--focus]:border-help has-[.StripeElement--invalid]:border-act">
      {children}
    </div>
  </div>
);

interface Props {
  amount: number;
  name: string;
  onBack: () => void;
  onPaid: (totalAmount: number) => void;
}

function CardForm({ amount, name, onBack, onPaid }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  /** Set once the money has moved, so a second try saves the payment and never charges again. */
  const [paidId, setPaidId] = useState<string | null>(null);

  const save = (paymentIntentId: string) =>
    api<{ totalAmount: number }>('/fundings/confirm', { method: 'POST', auth: true, body: { paymentIntentId } });

  async function pay(event: FormEvent) {
    event.preventDefault();
    const card = elements?.getElement(CardNumberElement);
    if (!stripe || (!card && !paidId)) return;
    setBusy(true);
    setError('');
    try {
      let id = paidId;
      if (!id) {
        const { clientSecret } = await api<{ clientSecret: string }>('/fundings/intent', { method: 'POST', auth: true, body: { amount } });
        const result = await stripe.confirmCardPayment(clientSecret, { payment_method: { card: card!, billing_details: { name } } });
        if (result.error) throw new Error(paymentMessage(result.error));
        id = result.paymentIntent.id;
        setPaidId(id);
      }
      onPaid((await save(id)).totalAmount);
    } catch (problem) {
      setError(errorMessage(problem));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={pay} className="mt-5.5 grid gap-4">
      <CardField label="Card number">
        <CardNumberElement options={{ style, showIcon: true }} />
      </CardField>
      <div className="grid grid-cols-2 gap-3.5">
        <CardField label="Expiry">
          <CardExpiryElement options={{ style }} />
        </CardField>
        <CardField label="CVC">
          <CardCvcElement options={{ style }} />
        </CardField>
      </div>
      <p className="flex items-center gap-2 text-sm text-slate">
        <Lock size={16} aria-hidden />
        Stripe handles the card. Ekbag never stores it.
      </p>
      {error && (
        <Note tone="wait" alert>
          {paidId ? `Your payment went through, but it is not in the list yet. ${error}` : error}
        </Note>
      )}
      <DialogActions>
        {!paidId && (
          <Button variant="outline" onClick={onBack} disabled={busy}>
            Back
          </Button>
        )}
        <Button type="submit" loading={busy} disabled={!stripe}>
          {paidId ? 'Try again' : `Pay ${taka(amount)}`}
        </Button>
      </DialogActions>
    </form>
  );
}

export function CardPayment(props: Props) {
  const [stripe, setStripe] = useState<Stripe | null>(null);
  const [problem, setProblem] = useState(KEY ? '' : 'Payments are not set up on this website yet.');

  useEffect(() => {
    if (!KEY) return;
    let open = true;
    getStripe()
      .then((loaded) => open && setStripe(loaded))
      .catch(() => open && setProblem('The payment form did not load. Check your connection, then try again.'));
    return () => {
      open = false;
    };
  }, []);

  if (problem || !stripe) {
    return (
      <>
        {problem ? (
          <Note tone="wait" alert className="mt-5.5">
            {problem}
          </Note>
        ) : (
          <Skeleton className="mt-5.5 h-48" />
        )}
        <DialogActions>
          <Button variant="outline" onClick={props.onBack}>
            Back
          </Button>
        </DialogActions>
      </>
    );
  }
  return (
    <Elements stripe={stripe}>
      <CardForm {...props} />
    </Elements>
  );
}
