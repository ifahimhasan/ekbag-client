'use client';

import { useEffect } from 'react';
import { ErrorState } from '@/components/ui/states';

export default function ErrorPage({ error, retry }: { error: Error; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="grid min-h-dvh place-items-center p-5">
      <ErrorState error={new Error('The server is not answering. Please try again in a moment.')} onRetry={retry} />
    </div>
  );
}
