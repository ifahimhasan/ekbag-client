import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Noto_Sans_Bengali } from 'next/font/google';
import type { ReactNode } from 'react';
import { Providers } from '@/components/providers';
import './globals.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' });
const bengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-bengali', preload: false });

export const metadata: Metadata = {
  title: { default: 'Ekbag | Find a blood donor near you', template: '%s | Ekbag' },
  description:
    'Search blood donors by group and upazila, post a request, or give blood to someone who is waiting near you in Bangladesh.',
};

export const viewport: Viewport = { themeColor: '#4a0b19' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${bengali.variable}`} data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
