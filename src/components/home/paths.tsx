import {
  BellRing,
  CircleCheck,
  Droplet,
  HandHeart,
  HeartHandshake,
  Hospital,
  type LucideIcon,
  UserCheck,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Reveal } from '../motion/reveal';
import { Button } from '../ui/button';

interface Path {
  icon: LucideIcon;
  title: string;
  background: string;
  color: string;
  steps: [LucideIcon, string, string][];
  action: string;
  href: string;
}

const PATHS: Path[] = [
  {
    icon: BellRing,
    title: 'I need blood',
    background: 'bg-rose',
    color: 'text-rose-ink',
    steps: [
      [Hospital, 'Post the request.', 'Add the blood group, hospital, date and time.'],
      [UserCheck, 'A donor accepts.', 'You see their name and email right away.'],
      [CircleCheck, 'Mark it done.', 'Close the request after the donation.'],
    ],
    action: 'Post a request',
    href: '/dashboard/create-donation-request',
  },
  {
    icon: HandHeart,
    title: 'I want to give blood',
    background: 'bg-safe-soft',
    color: 'text-safe-ink',
    steps: [
      [Users, 'Join as a donor.', 'Add your blood group, district and upazila.'],
      [HeartHandshake, 'Choose a request.', 'Pick one that fits your group and your day.'],
      [Droplet, 'Donate at the hospital.', 'The staff check your health first.'],
    ],
    action: 'Join as a donor',
    href: '/register',
  },
];

export function Paths() {
  return (
    <section className="section">
      <div className="page">
        <Reveal>
          <h2 className="heading">Start from what you need</h2>
        </Reveal>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {PATHS.map((path, index) => (
            <Reveal key={path.title} delay={index * 0.1} className={cn('flex flex-col items-start rounded-[28px] p-6 md:p-10', path.background)}>
              <path.icon size={30} className={path.color} aria-hidden />
              <h3 className="mt-4.5 text-[29px] leading-tight font-semibold tracking-tight">{path.title}</h3>
              <ul className="mt-6 mb-8 grid gap-4.5">
                {path.steps.map(([Icon, title, text]) => (
                  <li key={title} className="flex gap-3.5">
                    <Icon size={21} className={cn('mt-0.5 shrink-0', path.color)} aria-hidden />
                    <span>
                      <strong>{title}</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-auto">
                <Link href={path.href}>{path.action}</Link>
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
