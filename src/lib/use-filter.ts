import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { query } from './api';

/** Keeps the status filter and page number in the address, so a reload shows the same rows. */
export function useFilter<T extends string>(allowed: readonly T[]) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const status = allowed.find((option) => option === params.get('status'));
  const page = Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1);

  const show = (next: { status?: T; page?: number }) =>
    router.replace(`${pathname}${query({ status: next.status, page: next.page && next.page > 1 ? next.page : undefined })}`, {
      scroll: false,
    });

  return {
    status,
    page,
    setStatus: (value: T | 'all') => show({ status: value === 'all' ? undefined : value }),
    setPage: (value: number) => show({ status, page: value }),
  };
}
