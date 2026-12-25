'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CircleCheck, Search, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { LiveRequest } from './live-request';

const rise = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export function Hero() {
  return (
    <div className="page grid items-center gap-8 pt-9 md:grid-cols-[1.02fr_1fr] md:pt-11 lg:gap-14">
      <motion.div initial="hidden" animate="shown" transition={{ staggerChildren: 0.09 }}>
        <motion.h1 variants={rise} className="display">
          The right blood donor, close to you
        </motion.h1>
        <motion.p variants={rise} className="lead text-[19px]">
          Search donors by blood group and upazila, or give blood to someone who is waiting near you.
        </motion.p>
        <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3 max-sm:*:w-full">
          <Button asChild>
            <Link href="/register">
              Join as a donor
              <ArrowRight size={18} className="transition-transform group-hover/button:translate-x-1" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/search">
              <Search size={18} aria-hidden />
              Search donors
            </Link>
          </Button>
        </motion.div>
        <motion.ul
          variants={rise}
          className="mt-7 grid gap-2.75 text-[15px] text-slate md:mt-8.5 [&_li]:flex [&_li]:items-center [&_li]:gap-2.5 [&_svg]:shrink-0 [&_svg]:text-safe"
        >
          <li>
            <ShieldCheck size={20} aria-hidden />A donor&apos;s contact stays private until they accept a request
          </li>
          <li>
            <CircleCheck size={20} aria-hidden />
            Free for donors and for patients
          </li>
        </motion.ul>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <LiveRequest />
      </motion.div>
    </div>
  );
}
