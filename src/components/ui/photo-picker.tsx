'use client';

import { Camera, ImageUp } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  file: File | null;
  onPick: (file: File) => void;
  hasPhoto?: boolean;
}

/** A button that opens the photo picker. */
export function PhotoButton({ file, onPick, hasPhoto }: Props) {
  const id = useId();
  const Icon = file || hasPhoto ? Camera : ImageUp;
  return (
    <span className="relative inline-flex">
      <input
        id={id}
        type="file"
        accept="image/*"
        className="peer sr-only"
        onChange={(event) => {
          const picked = event.target.files?.[0];
          if (picked) onPick(picked);
          event.target.value = '';
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-edge bg-white px-4 text-[15px] font-semibold',
          'transition hover:bg-fog peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#7fa2f2]',
        )}
      >
        <Icon size={18} aria-hidden />
        {file || hasPhoto ? 'Change photo' : 'Upload photo'}
      </label>
    </span>
  );
}

/** A picked file as an address the browser can show at once. */
export function usePreview(file: File | null) {
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);
  useEffect(() => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview({ file, url: String(reader.result) });
    reader.readAsDataURL(file);
    return () => reader.abort();
  }, [file]);
  return file && preview?.file === file ? preview.url : null;
}
