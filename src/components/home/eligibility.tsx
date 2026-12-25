'use client';

import { CircleCheck, Hourglass } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '../motion/reveal';
import { Button } from '../ui/button';
import { ChipGroup } from '../ui/chip';

const LAST = ['Never', '4+ months ago', 'Recently'] as const;
const YES_NO = ['Yes', 'No'] as const;

interface Answers {
  age: number;
  weight: number;
  last: (typeof LAST)[number];
  well: (typeof YES_NO)[number];
}

/** The first reason to wait, or null when every basic rule is met. */
function reasonToWait({ age, weight, last, well }: Answers): [title: string, text: string] | null {
  if (well === 'No') {
    return ['Wait until you feel better', 'A cold, flu or other infection should clear first. Join now and donate when you are well.'];
  }
  if (age < 18) return ['You can donate from 18', 'Until then, you can share requests with family and friends.'];
  if (age > 65) return ['Ask a doctor first', 'The usual upper age is 65. A donation centre can tell you what applies to you.'];
  if (weight < 50) return ['You need to weigh 50 kg or more', 'This limit protects you from feeling faint after donating.'];
  if (last === 'Recently') {
    return ['Give your body more time', 'Wait at least 12 weeks between donations if you are a man, and 16 weeks if you are a woman.'];
  }
  return null;
}

interface SliderProps {
  label: string;
  unit: string;
  min: number;
  max: number;
  value: number;
  good: boolean;
  onChange: (value: number) => void;
}

const Slider = ({ label, unit, min, max, value, good, onChange }: SliderProps) => (
  <label className="grid gap-2 font-semibold">
    <span className="flex items-baseline justify-between">
      {label}
      <span className={cn('text-2xl tracking-tight', good ? 'text-safe' : 'text-wait-ink')}>
        {value} {unit}
      </span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      aria-valuetext={`${value} ${unit}`}
      onChange={(event) => onChange(Number(event.target.value))}
      className={cn('h-7 w-full cursor-pointer', good ? 'accent-safe' : 'accent-wait-ink')}
    />
  </label>
);

export function Eligibility() {
  const [answers, setAnswers] = useState<Answers>({ age: 26, weight: 62, last: 'Never', well: 'Yes' });
  const set = (change: Partial<Answers>) => setAnswers({ ...answers, ...change });
  const { age, weight, last, well } = answers;
  const ageOk = age >= 18 && age <= 65;
  const weightOk = weight >= 50;
  const wait = reasonToWait(answers);
  const checks: [string, boolean][] = [
    ['18 to 65 years old', ageOk],
    ['50 kg or more', weightOk],
    ['Enough time since the last donation', last !== 'Recently'],
    ['Feeling well today', well === 'Yes'],
  ];

  return (
    <section id="check" className="section">
      <div className="page">
        <Reveal>
          <h2 className="heading">Can you donate? Check it now</h2>
          <p className="lead">Four quick answers, no account needed.</p>
        </Reveal>
        <div className="mt-9 grid overflow-hidden rounded-[28px] border border-line shadow-float md:grid-cols-[1.15fr_1fr]">
          <div className="grid content-start gap-7 p-6 md:p-10">
            <Slider label="Your age" unit="years" min={14} max={75} value={age} good={ageOk} onChange={(value) => set({ age: value })} />
            <Slider label="Your weight" unit="kg" min={35} max={110} value={weight} good={weightOk} onChange={(value) => set({ weight: value })} />
            <div>
              <p className="mb-2.5 font-semibold">Last time you gave blood</p>
              <ChipGroup label="Last donation" options={LAST} value={last} onChange={(value) => set({ last: value })} />
            </div>
            <div>
              <p className="mb-2.5 font-semibold">Do you feel well today?</p>
              <ChipGroup label="Feeling well" options={YES_NO} value={well} onChange={(value) => set({ well: value })} />
            </div>
          </div>
          <div aria-live="polite" className={cn('flex flex-col p-6 transition-colors duration-300 md:p-10', wait ? 'bg-wait-soft' : 'bg-safe-soft')}>
            <span className={cn('self-start rounded-full px-2.75 py-1 text-sm font-semibold text-white', wait ? 'bg-wait-ink' : 'bg-safe')}>
              {wait ? 'Not yet' : 'Good to go'}
            </span>
            <p className={cn('mt-5.5 text-[33px] leading-[1.12] font-semibold tracking-tight', wait ? 'text-wait-ink' : 'text-safe')}>
              {wait ? wait[0] : 'You can likely donate'}
            </p>
            <p className="mt-3.5 text-[17px]">
              {wait ? wait[1] : 'Your answers meet the basic criteria. Join now and choose a request near you.'}
            </p>
            <ul className="mt-6 grid gap-2.5 text-[15px] font-medium max-md:hidden">
              {checks.map(([label, good]) => (
                <li key={label} className={cn('flex items-center gap-2.5', good ? 'text-safe' : 'text-wait-ink')}>
                  {good ? <CircleCheck size={19} aria-hidden /> : <Hourglass size={19} aria-hidden />}
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Button asChild className="w-full">
                <Link href={age < 18 ? '/donation-requests' : '/register'}>{age < 18 ? 'See requests to share' : 'Join as a donor'}</Link>
              </Button>
              <p className="mt-3.5 text-sm text-[#414957]">
                Based on World Health Organization donor criteria. The donation centre makes the final decision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
