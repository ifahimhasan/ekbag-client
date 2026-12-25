'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { errorMessage } from '@/lib/api';
import { authClient, goTo } from '@/lib/auth-client';
import { uploadPhoto } from '@/lib/photo';
import { BLOOD_GROUPS } from '@/lib/types';
import { DonorCard } from '../donor-card';
import { AreaFields } from '../ui/area-fields';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { ChipGroup } from '../ui/chip';
import { InputField } from '../ui/field';
import { Fieldset } from '../ui/fieldset';
import { Note } from '../ui/note';
import { PhotoButton, usePreview } from '../ui/photo-picker';

const schema = z
  .object({
    bloodGroup: z.enum(BLOOD_GROUPS),
    name: z.string().trim().min(2, 'Write your full name').max(60, 'That name is too long'),
    email: z.email('Write a valid email'),
    district: z.string(),
    upazila: z.string(),
    password: z.string().min(6, 'Use 6 characters or more').max(128, 'That password is too long'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'The two passwords are not the same',
    path: ['confirmPassword'],
  });

export function RegisterForm({ next }: { next: string }) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const preview = usePreview(photo);
  const { register, handleSubmit, setValue, control, formState } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      bloodGroup: 'O+',
      name: '',
      email: '',
      district: 'Dhaka',
      upazila: 'Savar',
      password: '',
      confirmPassword: '',
    },
  });
  const [bloodGroup, name, district, upazila] = useWatch({ control, name: ['bloodGroup', 'name', 'district', 'upazila'] });
  const { errors } = formState;

  const join = handleSubmit(async ({ name, email, password, bloodGroup, district, upazila }) => {
    setError('');
    setBusy(true);
    let image: string | undefined;
    if (photo) {
      try {
        image = await uploadPhoto(photo);
      } catch (problem) {
        // A photo problem must not stop someone from joining. They can add it later in their profile.
        toast.error(errorMessage(problem));
      }
    }
    const result = await authClient.signUp.email({ name, email, password, bloodGroup, district, upazila, image }).catch(() => null);
    if (result?.data) return goTo(next);
    setBusy(false);
    setError(
      result?.error.code?.includes('ALREADY_EXISTS')
        ? 'This email already has an account. Log in instead.'
        : (result?.error.message ?? 'The server is not answering. Please try again in a moment.'),
    );
  });

  return (
    <div className="page grid flex-1 gap-x-7 pt-8 pb-12 md:grid-cols-[1fr_290px] md:pt-14 md:pb-22 lg:grid-cols-[1fr_380px] lg:gap-x-16">
      <div>
        <h1 className="heading">Join as a donor</h1>
        <p className="lead">
          It takes about a minute. Already joined?{' '}
          <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-act-dark underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>

      <aside className="my-6 md:col-start-2 md:row-span-2 md:row-start-1 md:my-0">
        <div className="md:sticky md:top-25">
          <DonorCard name={name} image={preview} bloodGroup={bloodGroup} district={district} upazila={upazila} />
          <Note tone="privacy" className="mt-4 max-md:hidden">
            Others see your name, group and area. Your email shows only after you accept a request.
          </Note>
        </div>
      </aside>

      <form onSubmit={join} noValidate className="grid gap-8 md:mt-8">
        <Fieldset legend="Your blood group">
          <ChipGroup
            label="Blood group"
            options={BLOOD_GROUPS}
            value={bloodGroup}
            onChange={(value) => setValue('bloodGroup', value)}
          />
        </Fieldset>
        <Fieldset legend="About you">
          <div className="mb-4.5 flex items-center gap-4">
            <Avatar name={name} image={preview} className="size-17 text-[21px]" />
            <PhotoButton file={photo} onPick={setPhoto} />
          </div>
          <div className="grid gap-4.5 md:grid-cols-2">
            <InputField label="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
            <InputField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
          </div>
        </Fieldset>
        <Fieldset legend="Where you can donate">
          <div className="grid gap-4.5 md:grid-cols-2">
            <AreaFields
              district={district}
              upazila={upazila}
              onChange={(area) => {
                setValue('district', area.district);
                setValue('upazila', area.upazila);
              }}
            />
          </div>
        </Fieldset>
        <Fieldset legend="Password">
          <div className="grid gap-4.5 md:grid-cols-2">
            <InputField
              label="Password"
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password', { deps: 'confirmPassword' })}
            />
            <InputField
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
          </div>
        </Fieldset>
        {error && (
          <Note tone="wait" alert>
            {error}
          </Note>
        )}
        <Button type="submit" loading={busy} className="sm:justify-self-start">
          Join as a donor
        </Button>
      </form>
    </div>
  );
}
