'use client';

import { useRouter } from 'next/navigation';
import { query } from '@/lib/api';
import { SearchForm } from '../search-form';

export function QuickSearch() {
  const router = useRouter();
  return (
    <div className="bg-[linear-gradient(#fff_90px,var(--color-fog)_90px)] pt-10 pb-6">
      <div className="page">
        <SearchForm onSearch={(search) => router.push(`/search${query({ ...search })}`)} />
      </div>
    </div>
  );
}
