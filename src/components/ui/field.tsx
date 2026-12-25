import { Lock } from 'lucide-react';
import { type ComponentProps, type ReactNode, useId } from 'react';
import { cn } from '@/lib/utils';

export const controlClass =
  'min-h-12.5 w-full rounded-xl border border-[#bfc5cf] bg-white px-3.5 py-3 text-base font-normal text-ink placeholder:text-[#6b7382] hover:border-[#8c95a4] aria-invalid:border-act [&[readonly]]:border-line [&[readonly]]:bg-fog disabled:border-line disabled:bg-fog disabled:opacity-100';

const selectClass =
  'appearance-none bg-[linear-gradient(45deg,transparent_50%,#535b6a_50%),linear-gradient(135deg,#535b6a_50%,transparent_50%)] bg-[length:6px_6px,6px_6px] bg-[position:right_20px_center,right_14px_center] bg-no-repeat pr-10 disabled:bg-none';

interface FieldProps {
  label: ReactNode;
  error?: string;
  className?: string;
  /** Shows a small lock, for values nobody can change here */
  locked?: boolean;
}

function Field({ label, error, className, locked, id, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <label htmlFor={id} className="flex items-center gap-1.5 text-sm font-semibold">
        {label}
        {locked && <Lock size={13} aria-label="Cannot be changed" />}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-act-dark">
          {error}
        </p>
      )}
    </div>
  );
}

const describe = (id: string, error?: string) => ({
  id,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${id}-error` : undefined,
});

export function InputField({ label, error, className, locked, ...props }: FieldProps & ComponentProps<'input'>) {
  const id = useId();
  return (
    <Field {...{ label, error, className, locked, id }}>
      <input {...props} {...describe(id, error)} readOnly={locked || props.readOnly} className={controlClass} />
    </Field>
  );
}

export function TextareaField({ label, error, className, ...props }: FieldProps & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <Field {...{ label, error, className, id }}>
      <textarea {...props} {...describe(id, error)} className={controlClass} />
    </Field>
  );
}

type SelectFieldProps = FieldProps & ComponentProps<'select'> & { options: readonly (string | [string, string])[] };

export function SelectField({ label, error, className, options, ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <Field {...{ label, error, className, id }}>
      <select {...props} {...describe(id, error)} className={cn(controlClass, selectClass)}>
        {options.map((option) => {
          const [value, text] = typeof option === 'string' ? [option, option] : option;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

export const SelectControl = ({ className, ...props }: ComponentProps<'select'>) => (
  <select {...props} className={cn(controlClass, selectClass, className)} />
);
