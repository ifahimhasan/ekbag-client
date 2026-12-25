import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { MAP_DOTS } from '@/lib/map-dots';
import { Button } from '../ui/button';
import { LogoMark } from './logo';

const COLUMNS = [
  {
    title: 'Blood',
    links: [
      ['Donation requests', '/donation-requests'],
      ['Search donors', '/search'],
      ['Join as a donor', '/register'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['Can I donate?', '/#check'],
      ['Funding', '/funding'],
      ['Contact us', '/#contact'],
    ],
  },
] as const;

const SOCIAL = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
  {
    name: 'X',
    href: 'https://x.com',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
];

/** The home page adds a last invitation above the links. */
export function Footer({ invite = false }: { invite?: boolean }) {
  return (
    <footer className="overflow-hidden bg-wine text-white">
      <div className="page relative pb-7">
        {invite && (
          <div className="pt-12 md:pt-21">
            <svg
              viewBox="0 0 440 630"
              aria-hidden
              className="absolute top-[-70px] right-8 hidden w-107.5 md:block"
              fill="none"
              stroke="#a63a50"
              strokeWidth="6.5"
              strokeLinecap="round"
            >
              <path d={MAP_DOTS} />
            </svg>
            <div className="relative">
              <h2 className="heading max-w-[13ch] lg:text-[60px]">Someone near you may need your group</h2>
              <p className="lead text-wine-text">Donors can join from all 64 districts of Bangladesh.</p>
              <Button asChild variant="white" className="mt-7.5">
                <Link href="/register">
                  Join as a donor
                  <ArrowRight size={18} className="transition-transform group-hover/button:translate-x-1" aria-hidden />
                </Link>
              </Button>
            </div>
            <div className="mt-10 border-t border-wine-line md:mt-22" />
          </div>
        )}

        <div className="relative grid grid-cols-2 gap-x-8 gap-y-8 pt-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.75">
              <LogoMark inverted />
              <span className="text-[25px] font-bold tracking-[-0.045em]">Ekbag</span>
            </div>
            <p className="mt-3.5 text-[15px] text-wine-text">
              <span lang="bn">এক ব্যাগ</span> means one bag, the words people use to ask for blood.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="font-semibold">{column.title}</h3>
              <ul className="mt-2 text-wine-text">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="block py-1.75 underline-offset-4 hover:text-white hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3 className="font-semibold">Follow</h3>
            <div className="mt-3.5 flex gap-2.5">
              {SOCIAL.map((site) => (
                <a
                  key={site.name}
                  href={site.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={site.name}
                  className="grid size-11.5 place-items-center rounded-xl bg-wine-light transition hover:bg-wine-line"
                >
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={site.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="relative mt-9 text-sm text-wine-text">© {new Date().getFullYear()} Ekbag</p>
      </div>
    </footer>
  );
}
