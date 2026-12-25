import { listGroups, patientsFor } from '@/lib/blood';
import type { BloodGroup } from '@/lib/types';
import { LogoMark } from './layout/logo';
import { Avatar } from './ui/avatar';

interface Props {
  name: string;
  image?: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
}

export const DonorCard = ({ name, image, bloodGroup, district, upazila }: Props) => (
  <div className="rounded-3xl bg-wine p-6.5 text-white">
    <div className="flex items-start justify-between">
      <span className="flex items-center gap-2.25 font-semibold">
        <LogoMark height={28} inverted />
        Donor card
      </span>
      <span className="text-[42px] leading-none font-bold tracking-tight">{bloodGroup}</span>
    </div>
    <div className="mt-11 flex items-center gap-3.5">
      <Avatar name={name} image={image} className="size-14.5 bg-white text-[19px] text-rose-ink" />
      <div>
        <p className="text-[21px] leading-tight font-semibold tracking-tight break-words">{name.trim() || 'Your name'}</p>
        <p className="text-[15px] text-wine-text">
          {upazila}, {district}
        </p>
      </div>
    </div>
    <p className="mt-5.5 border-t border-wine-line pt-4 text-[15px] text-wine-text">Can help {listGroups(patientsFor(bloodGroup))}</p>
  </div>
);
