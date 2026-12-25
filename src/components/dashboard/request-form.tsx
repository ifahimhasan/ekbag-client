'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { api, errorMessage } from '@/lib/api';
import { today } from '@/lib/format';
import { DISTRICT_NAMES, upazilasOf } from '@/lib/geo';
import { useReach } from '@/lib/queries';
import { BLOOD_GROUPS, type BloodGroup } from '@/lib/types';
import { AreaFields } from '../ui/area-fields';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { ChipGroup } from '../ui/chip';
import { InputField, TextareaField } from '../ui/field';
import { Fieldset } from '../ui/fieldset';
import { Pill } from '../ui/pill';

const text = (message: string, max: number) => z.string().trim().min(2, message).max(max, 'That is too long');

const schema = z.object({
  bloodGroup: z.enum(BLOOD_GROUPS),
  recipientName: text('Write the recipient name', 80),
  hospital: text('Write the hospital name', 120),
  district: z.string(),
  upazila: z.string(),
  address: text('Write the full address', 200),
  donationDate: z.string().min(1, 'Choose a date'),
  donationTime: z.string().min(1, 'Choose a time'),
  message: z.string().trim().min(10, 'Write at least a short sentence').max(1000, 'That is too long'),
});
type Values = z.infer<typeof schema>;

interface Props {
  requester: { name: string; email: string };
  /** The request to edit. Without it, the form creates a new one. */
  request?: Values & { id: string };
  /** First values for a new request, from a donor search */
  start?: { bloodGroup?: string; district?: string; upazila?: string };
}

const NEXT_STEPS = [
  ['wait', 'Pending', 'Donors see your request.'],
  ['help', 'In progress', 'A donor accepts. You get their name and email.'],
  ['safe', 'Done', 'You close it after the donation.'],
] as const;

/** How many donors nearby could answer, which helps people fill in the right area. */
function Reach({ bloodGroup, district }: { bloodGroup: BloodGroup; district: string }) {
  const { data } = useReach(bloodGroup, district);
  return (
    <div className="rounded-3xl bg-safe-soft p-6.5">
      <p className="text-[42px] leading-none font-semibold tracking-tight text-safe">{data?.count ?? '...'}</p>
      <p aria-live="polite" className="mt-2 text-lg leading-snug font-semibold">
        {data?.count === 1 ? 'donor' : 'donors'} in {district} can give to {bloodGroup}
      </p>
      {data && <p className="mt-2 text-[#414957]">Matching groups: {data.groups.join(', ')}</p>}
    </div>
  );
}

export function RequestForm({ requester, request, start }: Props) {
  const router = useRouter();
  const client = useQueryClient();
  const district = DISTRICT_NAMES.includes(start?.district ?? '') ? start!.district! : 'Dhaka';
  const { register, handleSubmit, setValue, control, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: request ?? {
      bloodGroup: BLOOD_GROUPS.find((group) => group === start?.bloodGroup) ?? 'O+',
      recipientName: '',
      hospital: '',
      district,
      upazila: upazilasOf(district).find((name) => name === start?.upazila) ?? upazilasOf(district)[0]!,
      address: '',
      donationDate: '',
      donationTime: '',
      message: '',
    },
  });
  const { errors, isSubmitting } = formState;
  const area = useWatch({ control, name: ['bloodGroup', 'district', 'upazila'] });

  const save = handleSubmit(async (values) => {
    try {
      await api(request ? `/donation-requests/${request.id}` : '/donation-requests', {
        method: request ? 'PATCH' : 'POST',
        auth: true,
        body: values,
      });
      toast.success(request ? 'Request updated' : 'Your request is live. Donors can see it now.');
      await Promise.all([client.invalidateQueries({ queryKey: ['requests'] }), client.invalidateQueries({ queryKey: ['stats'] })]);
      if (request) router.back();
      else router.push('/dashboard/my-donation-requests');
    } catch (error) {
      toast.error(errorMessage(error));
    }
  });

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_316px]">
      <Card className="p-5 md:p-8">
        <form onSubmit={save} noValidate className="grid gap-7.5">
          <Fieldset legend="Blood group needed">
            <ChipGroup
              label="Blood group needed"
              options={BLOOD_GROUPS}
              value={area[0]}
              onChange={(value) => setValue('bloodGroup', value)}
            />
          </Fieldset>
          <Fieldset legend="Patient and hospital">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <InputField label="Recipient name" error={errors.recipientName?.message} {...register('recipientName')} />
              <InputField
                label="Hospital name"
                placeholder="Dhaka Medical College Hospital"
                error={errors.hospital?.message}
                {...register('hospital')}
              />
              <AreaFields
                prefix="Recipient"
                district={area[1]}
                upazila={area[2]}
                onChange={(next) => {
                  setValue('district', next.district);
                  setValue('upazila', next.upazila);
                }}
              />
              <InputField
                label="Full address"
                placeholder="Zahir Raihan Rd, Dhaka"
                className="sm:col-span-2"
                error={errors.address?.message}
                {...register('address')}
              />
            </div>
          </Fieldset>
          <Fieldset legend="When the blood is needed">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <InputField
                label="Donation date"
                type="date"
                min={request ? undefined : today()}
                error={errors.donationDate?.message}
                {...register('donationDate')}
              />
              <InputField label="Donation time" type="time" error={errors.donationTime?.message} {...register('donationTime')} />
            </div>
          </Fieldset>
          <TextareaField label="Why the blood is needed" rows={4} error={errors.message?.message} {...register('message')} />
          <Fieldset legend="Requested by">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <InputField label="Requester name" value={requester.name} locked />
              <InputField label="Requester email" value={requester.email} locked />
            </div>
          </Fieldset>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" loading={isSubmitting}>
              {request ? 'Update donation request' : 'Request blood'}
            </Button>
            {request && (
              <Button variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </Card>
      <aside className="grid gap-4 md:max-lg:grid-cols-2 lg:sticky lg:top-8">
        <Reach bloodGroup={area[0]} district={area[1]} />
        <Card className="p-6">
          <h2 className="title text-[19px]">What happens next</h2>
          <ol className="mt-3.5 grid gap-3.5 text-[15px]">
            {NEXT_STEPS.map(([tone, name, detail]) => (
              <li key={name} className="grid justify-items-start gap-1.25">
                <Pill tone={tone}>{name}</Pill>
                {detail}
              </li>
            ))}
          </ol>
        </Card>
      </aside>
    </div>
  );
}
