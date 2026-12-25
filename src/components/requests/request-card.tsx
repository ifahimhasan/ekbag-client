import { Calendar, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';
import { daysUntil, formatDate, formatTime, whenLabel } from '@/lib/format';
import type { RequestCard as Request } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Card, liftClass } from '../ui/card';
import { GroupBadge } from '../ui/group-badge';
import { Pill } from '../ui/pill';

/** highlight turns the button red, for a request the visitor can answer. */
export function RequestCard({ request, highlight = false }: { request: Request; highlight?: boolean }) {
  const days = daysUntil(request.donationDate);
  return (
    <Card className={cn('flex h-full flex-col p-5.5', liftClass)}>
      <div className="flex items-start justify-between">
        <GroupBadge group={request.bloodGroup} />
        <Pill tone={days >= 0 && days <= 3 ? 'wait' : 'quiet'}>
          <Clock size={15} aria-hidden />
          {whenLabel(request.donationDate)}
        </Pill>
      </div>
      <h3 className="title mt-4.5">{request.recipientName}</h3>
      <ul className="mt-2.5 mb-5.5 grid gap-1.75 text-[15px] text-slate [&_li]:flex [&_li]:items-center [&_li]:gap-2.25 [&_svg]:shrink-0">
        <li>
          <MapPin size={17} aria-hidden />
          {request.upazila}, {request.district}
        </li>
        <li>
          <Calendar size={17} aria-hidden />
          {formatDate(request.donationDate)}
        </li>
        <li>
          <Clock size={17} aria-hidden />
          {formatTime(request.donationTime)}
        </li>
      </ul>
      <Button asChild variant={highlight ? 'primary' : 'outline'} className="mt-auto">
        <Link href={`/donation-requests/${request.id}`} aria-label={`View the request for ${request.recipientName}`}>
          View request
        </Link>
      </Button>
    </Card>
  );
}
