'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { type ReactNode, useState } from 'react';
import { Toaster } from 'sonner';
import { ApiError } from '@/lib/api';

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 15_000,
            // Try again when the server hiccups, not when it has already said no.
            retry: (count, error) => count < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
          },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Toaster
        position="bottom-center"
        offset={24}
        mobileOffset={{ bottom: 88 }}
        toastOptions={{
          classNames: {
            toast: '!rounded-[14px] !border-0 !bg-forest !text-white !font-sans !text-[15px] !font-medium !shadow-pop',
            error: '!bg-wine',
          },
        }}
      />
    </QueryClientProvider>
  );
}
