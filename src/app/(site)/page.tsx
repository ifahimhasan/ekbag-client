import { Search } from 'lucide-react';
import Link from 'next/link';
import { BloodMatch } from '@/components/home/blood-match';
import { Contact } from '@/components/home/contact';
import { Eligibility } from '@/components/home/eligibility';
import { HelpAndFunding } from '@/components/home/help-and-funding';
import { Hero } from '@/components/home/hero';
import { OpenRequests } from '@/components/home/open-requests';
import { Paths } from '@/components/home/paths';
import { QuickSearch } from '@/components/home/quick-search';
import { Footer } from '@/components/layout/footer';
import { MobileActions } from '@/components/layout/mobile-actions';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <OpenRequests />
      <Paths />
      <BloodMatch />
      <Eligibility />
      <HelpAndFunding />
      <Contact />
      <Footer invite />
      <MobileActions>
        <Button asChild variant="outline" className="px-2.5">
          <Link href="/search">
            <Search size={18} aria-hidden />
            Search
          </Link>
        </Button>
        <Button asChild className="px-2.5">
          <Link href="/register">Join as a donor</Link>
        </Button>
      </MobileActions>
    </>
  );
}
