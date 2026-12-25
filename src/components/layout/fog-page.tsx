import type { ReactNode } from 'react';
import { Footer } from './footer';

/** The light grey page with a footer that lists and details use. */
export const FogPage = ({ children }: { children: ReactNode }) => (
  <>
    <div className="flex-1 bg-fog">
      <div className="page pt-8 pb-14 md:pt-14 md:pb-22">{children}</div>
    </div>
    <Footer />
  </>
);
