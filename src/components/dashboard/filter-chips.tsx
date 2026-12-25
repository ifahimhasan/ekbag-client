import { Chip } from '../ui/chip';

interface Props<T extends string> {
  label: string;
  options: readonly (readonly [T, string])[];
  counts?: Record<T, number>;
  value: T;
  onChange: (value: T) => void;
}

/** Filters with the number of matches in each. */
export const FilterChips = <T extends string>({ label, options, counts, value, onChange }: Props<T>) => (
  <div role="group" aria-label={label} className="mb-4.5 flex flex-wrap gap-2">
    {options.map(([key, text]) => (
      <Chip key={key} selected={key === value} onClick={() => onChange(key)}>
        {text} {counts && <span className="ml-1 font-medium opacity-75">{counts[key]}</span>}
      </Chip>
    ))}
  </div>
);
