import type { Metadata } from 'next';
import { FundingList } from '@/components/funding/funding-list';
import { Footer } from '@/components/layout/footer';
import { PageHeading } from '@/components/ui/page-heading';
import { MAX_FUND, MIN_FUND } from '@/lib/funding';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Funding' };

export default async function FundingPage({ searchParams }: PageProps<'/funding'>) {
  const amount = Number((await searchParams).amount);
  const asked = Number.isInteger(amount) && amount >= MIN_FUND && amount <= MAX_FUND ? amount : null;
  const user = await requireUser(asked ? `/funding?amount=${asked}` : '/funding');
  return (
    <>
      <div className="page flex-1 pt-8 pb-14 md:pt-14 md:pb-22">
        <PageHeading title="Funding">Every contribution pays for keeping donors and patients connected.</PageHeading>
        <FundingList name={user.name} askedAmount={asked} />
      </div>
      <Footer />
    </>
  );
}
