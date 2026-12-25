import Link from 'next/link';
import { cn } from '@/lib/utils';

// The Bangla digit one, inside a blood bag
const ONE =
  'M222 229V340Q136 340 83 296Q30 251 30 172Q30 88 87 39Q144 -10 248 -10Q360 -10 424 50Q487 110 487 210Q487 268 462 322Q437 376 402 416Q367 455 332 490Q296 525 271 560Q246 596 246 627Q246 649 253 671H119Q111 640 111 610Q111 565 136 524Q160 482 195 448Q230 414 265 380Q300 346 324 302Q349 259 349 211Q349 163 322 136Q294 108 247 108Q211 108 188 125Q165 142 165 173Q165 200 180 214Q195 229 222 229Z';

export function LogoMark({ height = 38, inverted = false }: { height?: number; inverted?: boolean }) {
  const bag = inverted ? '#ffffff' : '#cf1f3a';
  const digit = inverted ? '#4a0b19' : '#ffffff';
  return (
    <svg width={Math.round((height * 48) / 57)} height={height} viewBox="0 0 48 57" aria-hidden className="shrink-0">
      <path
        d="M11 1H37Q47 1 47 11V36Q47 50 33 50H30V54Q30 57 27 57H21Q18 57 18 54V50H15Q1 50 1 36V11Q1 1 11 1Z"
        fill={bag}
      />
      <rect x="17" y="6" width="14" height="3.6" rx="1.8" fill={digit} />
      <path transform="translate(12.6 43) scale(.044 -.041)" d={ONE} fill={digit} />
    </svg>
  );
}

interface Props {
  inverted?: boolean;
  className?: string;
  nameClassName?: string;
}

export const Logo = ({ inverted, className, nameClassName }: Props) => (
  <Link href="/" aria-label="Ekbag home" className={cn('inline-flex items-center gap-2.75', className)}>
    <LogoMark inverted={inverted} />
    <span className={cn('text-[25px] font-bold tracking-[-0.045em]', nameClassName)}>Ekbag</span>
  </Link>
);
