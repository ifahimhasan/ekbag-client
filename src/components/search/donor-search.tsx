'use client';

import { FileDown, SearchX } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { query } from '@/lib/api';
import { downloadDonors } from '@/lib/donors-pdf';
import { plural } from '@/lib/format';
import { DISTRICT_NAMES, upazilasOf } from '@/lib/geo';
import { type DonorSearch as Search, useDonors } from '@/lib/queries';
import { BLOOD_GROUPS, type Donor } from '@/lib/types';
import { cn } from '@/lib/utils';
import { SearchForm } from '../search-form';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { GroupBadge } from '../ui/group-badge';
import { Note } from '../ui/note';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';

const askLink = ({ bloodGroup, district, upazila }: Search) =>
  `/dashboard/create-donation-request${query({ bloodGroup, district, upazila })}`;

/** The search in the address, or null when it is missing or not a real place. */
function readSearch(params: URLSearchParams): Search | null {
  const bloodGroup = BLOOD_GROUPS.find((group) => group === params.get('bloodGroup'));
  const district = params.get('district') ?? '';
  const upazila = params.get('upazila') ?? '';
  if (!bloodGroup || !DISTRICT_NAMES.includes(district) || !upazilasOf(district).includes(upazila)) return null;
  return { bloodGroup, district, upazila };
}

const Idle = () => (
  <div className="mt-11 flex flex-col items-center gap-3.5 px-6 py-14 text-center">
    <svg width="180" height="116" viewBox="0 0 180 116" aria-hidden>
      <circle cx="90" cy="58" r="56" fill="#eceef2" />
      <circle cx="90" cy="58" r="34" fill="#dde1e8" />
      <circle cx="90" cy="58" r="15" fill="#fff" />
      <g fill="#a9b0bc">
        <circle cx="28" cy="40" r="9" />
        <circle cx="150" cy="30" r="9" />
        <circle cx="146" cy="92" r="9" />
      </g>
      <path d="M37 42 74 55M142 34 105 53M138 88 104 65" stroke="#a9b0bc" strokeWidth="2" strokeDasharray="3 6" />
    </svg>
    <h2 className="title">Your donors will show here</h2>
    <p className="text-slate">Fill in the form and press Search donors.</p>
  </div>
);

const DonorResult = ({ donor, search }: { donor: Donor; search: Search }) => (
  <Card className="grid gap-4.5 p-5">
    <div className="flex items-center gap-3.5">
      <Avatar name={donor.name} image={donor.image} className="size-13" />
      <div className="min-w-0 flex-1">
        <h3 className="text-lg leading-tight font-semibold break-words">{donor.name}</h3>
        <p className="text-sm text-slate">
          {donor.upazila}, {donor.district}
        </p>
      </div>
      <GroupBadge group={donor.bloodGroup} className="size-12 rounded-[14px] text-lg" />
    </div>
    <Button asChild variant="outline">
      <Link href={askLink(search)}>Ask for blood</Link>
    </Button>
  </Card>
);

/** Stays empty until someone searches. The search lives in the address, so it survives a reload. */
export function DonorSearch() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const search = readSearch(params);
  const matching = params.get('matching') === 'true';
  const { data: donors, error, refetch } = useDonors(search, matching);
  const [saving, setSaving] = useState(false);

  const show = (next: Search, wide: boolean) =>
    router.replace(`${pathname}${query({ ...next, matching: wide || undefined })}`, { scroll: false });

  async function savePdf() {
    if (!donors || !search) return;
    setSaving(true);
    try {
      await downloadDonors(donors, search);
    } catch (problem) {
      console.error(problem);
      toast.error('The PDF could not be made. Please try again.');
    }
    setSaving(false);
  }

  return (
    <>
      <div className="mt-7">
        <SearchForm key={params.toString()} initial={search ?? undefined} onSearch={(next) => show(next, false)} />
      </div>

      {!search ? (
        <Idle />
      ) : error && !donors ? (
        <div className="mt-9">
          <ErrorState error={error} onRetry={refetch} />
        </div>
      ) : !donors ? (
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : donors.length === 0 ? (
        <EmptyState
          className="mt-9"
          icon={SearchX}
          title={`No ${matching ? 'matching' : search.bloodGroup} donor in ${search.upazila} yet`}
          text="Post a request, so donors in nearby areas can see it too."
        >
          <Button asChild>
            <Link href={askLink(search)}>Post a request</Link>
          </Button>
          {!matching && search.bloodGroup !== 'O-' && (
            <Button variant="outline" onClick={() => show(search, true)}>
              Show matching groups
            </Button>
          )}
        </EmptyState>
      ) : (
        <>
          <div className="mt-9 mb-4.5 flex flex-wrap items-center justify-between gap-3.5">
            <h2 aria-live="polite" className="text-[27px] leading-tight font-semibold tracking-tight">
              {plural(donors.length, 'donor', 'donors')} in {search.upazila}, {search.district}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {search.bloodGroup !== 'O-' && (
                <Button
                  variant="outline"
                  aria-pressed={matching}
                  onClick={() => show(search, !matching)}
                  className={cn('max-sm:shrink max-sm:whitespace-normal', matching && 'border-safe text-safe')}
                >
                  {matching ? `Only ${search.bloodGroup}` : `Show all groups that can give to ${search.bloodGroup}`}
                </Button>
              )}
              <Button variant="outline" loading={saving} onClick={savePdf}>
                {!saving && <FileDown size={18} aria-hidden />}
                Download PDF
              </Button>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {donors.map((donor) => (
              <DonorResult key={donor.id} donor={donor} search={search} />
            ))}
          </div>
          <Note tone="privacy" className="mt-5.5">
            Post a request and donors in this area can answer it. You get the email of the donor who accepts.
          </Note>
        </>
      )}
    </>
  );
}
