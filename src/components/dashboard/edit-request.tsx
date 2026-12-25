'use client';

import { FileQuestion } from 'lucide-react';
import Link from 'next/link';
import { ApiError } from '@/lib/api';
import { useRequest } from '@/lib/queries';
import { Button } from '../ui/button';
import { EmptyState, ErrorState, Skeleton } from '../ui/states';
import { RequestForm } from './request-form';

export function EditRequest({ id }: { id: string }) {
  const { data: request, error, refetch } = useRequest(id);
  const missing = error instanceof ApiError && (error.status === 404 || error.status === 400);
  if (missing || (request && !request.canManage)) {
    return (
      <EmptyState icon={FileQuestion} title="You cannot edit this request" text="It was deleted, or it belongs to someone else.">
        <Button asChild>
          <Link href="/dashboard/my-donation-requests">Go to my requests</Link>
        </Button>
      </EmptyState>
    );
  }
  if (error && !request) return <ErrorState error={error} onRetry={refetch} />;
  if (!request) return <Skeleton className="h-200" />;
  return <RequestForm request={request} requester={{ name: request.requesterName, email: request.requesterEmail }} />;
}
