'use client';

import { MAP_DOTS } from '@/lib/map-dots';
import { useOpenRequests } from '@/lib/queries';

/** The wine panel beside the login form, with a live count of open requests. */
export function WaitingPanel() {
  const { data } = useOpenRequests({ limit: 1 });
  return (
    <aside className="relative min-h-150 overflow-hidden rounded-[32px] bg-wine max-md:hidden">
      <svg
        viewBox="0 0 440 630"
        aria-hidden
        className="absolute top-5 -right-7.5 h-[94%]"
        fill="none"
        stroke="#a63a50"
        strokeWidth="6.5"
        strokeLinecap="round"
      >
        <path d={MAP_DOTS} />
      </svg>
      {data && data.total > 0 && (
        <div className="absolute inset-x-9 bottom-9 animate-fade text-white">
          <p className="text-[56px] leading-none font-semibold tracking-tight">{data.total}</p>
          <p className="mt-2 max-w-[16ch] text-[21px] leading-snug font-semibold">
            {data.total === 1 ? 'request is waiting for a donor' : 'requests are waiting for a donor'}
          </p>
        </div>
      )}
    </aside>
  );
}
