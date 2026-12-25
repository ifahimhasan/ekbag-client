'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { authClient, goTo } from '@/lib/auth-client';
import { Button } from '../ui/button';
import { InputField } from '../ui/field';
import { Note } from '../ui/note';

const schema = z.object({
  email: z.email('Write a valid email'),
  password: z.string().min(1, 'Write your password'),
});

const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD;
const DEMO = ['Donor', 'Volunteer', 'Admin'] as const;

export function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState('');
  const [entering, setEntering] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  async function enter(email: string, password: string, button: string) {
    setError('');
    setEntering(button);
    const result = await authClient.signIn.email({ email: email.trim(), password }).catch(() => null);
    if (result?.data) return goTo(next); // the button keeps spinning until the next page opens
    setEntering(null);
    setError(
      result?.error.status === 401
        ? 'The email or password is not right. Check them and try again.'
        : (result?.error.message ?? 'The server is not answering. Please try again in a moment.'),
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit(({ email, password }) => enter(email, password, 'form'))} noValidate className="mt-7.5 grid gap-4.5">
        <InputField label="Email" type="email" autoComplete="email" error={formState.errors.email?.message} {...register('email')} />
        <InputField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={formState.errors.password?.message}
          {...register('password')}
        />
        {error && (
          <Note tone="wait" alert>
            {error}
          </Note>
        )}
        <Button type="submit" loading={entering === 'form'} disabled={entering !== null}>
          Log in
        </Button>
      </form>
      <p className="mt-5">
        New here?{' '}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-act-dark underline underline-offset-4">
          Join as a donor
        </Link>
      </p>
      {DEMO_PASSWORD && (
        <div className="mt-9 border-t border-line pt-6">
          <p className="font-semibold">Try a demo account</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {DEMO.map((role) => (
              <Button
                key={role}
                variant="outline"
                loading={entering === role}
                disabled={entering !== null}
                onClick={() => enter(`${role.toLowerCase()}@example.com`, DEMO_PASSWORD, role)}
              >
                {role}
              </Button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
