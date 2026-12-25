import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FogPage } from '@/components/layout/fog-page';
import { DonorSearch } from '@/components/search/donor-search';
import { PageHeading } from '@/components/ui/page-heading';

export const metadata: Metadata = {
  title: 'Search donors',
  description: 'Find blood donors by blood group, district and upazila.',
};

export default function SearchPage() {
  return (
    <FogPage>
      <PageHeading title="Search donors">Choose a blood group and an area to see donors near the hospital.</PageHeading>
      <Suspense>
        <DonorSearch />
      </Suspense>
    </FogPage>
  );
}
