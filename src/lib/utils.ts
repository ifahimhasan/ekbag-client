import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: { 'font-size': ['display', 'heading', 'heading-sm', 'title', 'lead'] },
  },
});

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
