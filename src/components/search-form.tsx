'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import type { DonorSearch } from '@/lib/queries';
import { BLOOD_GROUPS, type BloodGroup } from '@/lib/types';
import { AreaFields } from './ui/area-fields';
import { Button } from './ui/button';
import { SelectField } from './ui/field';

interface Props {
  initial?: DonorSearch;
  onSearch: (search: DonorSearch) => void;
}

export function SearchForm({ initial, onSearch }: Props) {
  const [search, setSearch] = useState<DonorSearch>(initial ?? { bloodGroup: 'O+', district: 'Dhaka', upazila: 'Savar' });
  return (
    <form
      aria-label="Search donors"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(search);
      }}
      className="grid grid-cols-2 items-end gap-3.5 rounded-3xl border border-line bg-white p-5 shadow-float sm:grid-cols-3 lg:grid-cols-[.8fr_1.1fr_1.1fr_auto] [&>div:first-child]:max-sm:col-span-full"
    >
      <SelectField
        label="Blood group"
        options={BLOOD_GROUPS}
        value={search.bloodGroup}
        onChange={(event) => setSearch({ ...search, bloodGroup: event.target.value as BloodGroup })}
      />
      <AreaFields district={search.district} upazila={search.upazila} onChange={(area) => setSearch({ ...search, ...area })} />
      <Button type="submit" className="max-lg:col-span-full">
        <Search size={18} aria-hidden />
        Search donors
      </Button>
    </form>
  );
}
