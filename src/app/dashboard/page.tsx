import { Overview } from '@/components/dashboard/overview';
import { requireUser } from '@/lib/session';

export default async function DashboardPage() {
  return <Overview user={await requireUser('/dashboard')} />;
}
