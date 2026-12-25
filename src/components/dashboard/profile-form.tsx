'use client';

import { Pencil } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';
import { api, errorMessage } from '@/lib/api';
import { uploadPhoto } from '@/lib/photo';
import { BLOOD_GROUPS, type BloodGroup, type User } from '@/lib/types';
import { DonorCard } from '../donor-card';
import { AreaFields } from '../ui/area-fields';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { InputField, SelectField } from '../ui/field';
import { PhotoButton, usePreview } from '../ui/photo-picker';

/** Locked until someone presses Edit. The email can never be changed. */
export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [draft, setDraft] = useState<User | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState('');
  const editing = draft !== null;
  const shown = draft ?? user;
  const image = usePreview(photo) ?? shown.image;
  const change = (values: Partial<User>) => setDraft({ ...shown, ...values });

  function stop() {
    setDraft(null);
    setPhoto(null);
    setNameError('');
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!draft) return;
    if (draft.name.trim().length < 2) return setNameError('Write your full name');
    setSaving(true);
    try {
      const { bloodGroup, district, upazila } = draft;
      const body = {
        name: draft.name.trim(),
        bloodGroup,
        district,
        upazila,
        ...(photo ? { image: await uploadPhoto(photo) } : {}),
      };
      await api('/users/me', { method: 'PATCH', auth: true, body });
      toast.success('Your profile is saved');
      router.refresh();
      stop();
    } catch (error) {
      toast.error(errorMessage(error));
    }
    setSaving(false);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_316px]">
      <Card className="p-5 md:p-8">
        <form onSubmit={save} noValidate>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3.5">
            <div className="flex items-center gap-4">
              <Avatar name={shown.name} image={image} className="size-18 text-[22px]" />
              {editing && <PhotoButton file={photo} onPick={setPhoto} hasPhoto={Boolean(user.image)} />}
            </div>
            {editing ? (
              <div className="flex gap-2.5">
                <Button key="cancel" variant="outline" onClick={stop} disabled={saving}>
                  Cancel
                </Button>
                <Button key="save" type="submit" loading={saving}>
                  Save
                </Button>
              </div>
            ) : (
              <Button key="edit" variant="outline" onClick={() => setDraft(user)}>
                <Pencil size={17} aria-hidden />
                Edit
              </Button>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField
              label="Name"
              value={shown.name}
              maxLength={60}
              readOnly={!editing}
              error={nameError}
              onChange={(event) => {
                setNameError('');
                change({ name: event.target.value });
              }}
            />
            <InputField label="Email" value={user.email} locked />
            <AreaFields district={shown.district} upazila={shown.upazila} disabled={!editing} onChange={change} />
            <SelectField
              label="Blood group"
              options={BLOOD_GROUPS}
              value={shown.bloodGroup}
              disabled={!editing}
              onChange={(event) => change({ bloodGroup: event.target.value as BloodGroup })}
            />
          </div>
        </form>
      </Card>
      <aside>
        <DonorCard name={shown.name} image={image} bloodGroup={shown.bloodGroup} district={shown.district} upazila={shown.upazila} />
      </aside>
    </div>
  );
}
