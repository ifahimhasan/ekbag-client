'use client';

import { DISTRICT_NAMES, upazilasOf } from '@/lib/geo';
import { SelectField } from './field';

interface Props {
  district: string;
  upazila: string;
  onChange: (area: { district: string; upazila: string }) => void;
  disabled?: boolean;
  /** Text before the labels, such as "Recipient" */
  prefix?: string;
}

/** District and upazila. A new district always picks an upazila that belongs to it. */
export function AreaFields({ district, upazila, onChange, disabled, prefix }: Props) {
  const label = (name: string) => (prefix ? `${prefix} ${name.toLowerCase()}` : name);
  return (
    <>
      <SelectField
        label={label('District')}
        options={DISTRICT_NAMES}
        value={district}
        disabled={disabled}
        onChange={(event) => onChange({ district: event.target.value, upazila: upazilasOf(event.target.value)[0]! })}
      />
      <SelectField
        label={label('Upazila')}
        options={upazilasOf(district)}
        value={upazila}
        disabled={disabled}
        onChange={(event) => onChange({ district, upazila: event.target.value })}
      />
    </>
  );
}
