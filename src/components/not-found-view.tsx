import Link from 'next/link';
import { Button } from './ui/button';

export const NotFoundView = () => (
  <div className="flex flex-1 flex-col items-center justify-center gap-3.5 px-6 py-24 text-center">
    <p className="text-[120px] leading-none font-semibold tracking-[-0.05em] text-act">404</p>
    <h1 className="heading">This page is not here</h1>
    <p className="text-lg text-slate">The link may be old, or the page has moved.</p>
    <div className="mt-3 flex flex-wrap justify-center gap-3">
      <Button asChild>
        <Link href="/">Go to home</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="/donation-requests">See donation requests</Link>
      </Button>
    </div>
  </div>
);
