'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { MAP_DOTS } from '@/lib/map-dots';
import { cn } from '@/lib/utils';
import { GroupBadge } from '../ui/group-badge';
import { Pill, type Tone } from '../ui/pill';

const STEPS: { name: string; tone: Tone; color: string; text: string; badge: string; title: string; detail: string }[] = [
  {
    name: 'Pending',
    tone: 'wait',
    color: '#f5a524',
    text: 'text-wait-ink',
    badge: '...',
    title: 'Looking for an O+ donor',
    detail: 'The request is on the public list',
  },
  {
    name: 'In progress',
    tone: 'help',
    color: '#6e9bff',
    text: 'text-help',
    badge: 'IH',
    title: 'Imran offered to donate',
    detail: 'O+ donor from Dhamrai, Dhaka',
  },
  {
    name: 'Done',
    tone: 'safe',
    color: '#3ed3ae',
    text: 'text-safe',
    badge: 'IH',
    title: 'Rahima got her blood',
    detail: 'Imran donated at the hospital',
  },
];

const DONORS = [
  { initials: 'IH', name: 'Imran', left: '18%', top: '43%' },
  { initials: 'SR', name: 'Sajid', left: '83%', top: '35%' },
  { initials: 'FI', name: 'Farhana', left: '81%', top: '56%' },
];

/** An example request that walks through its three steps. A click on a step stops the walk. */
export function LiveRequest() {
  const [index, setIndex] = useState(1);
  const [walking, setWalking] = useState(true);
  const still = useReducedMotion();
  const step = STEPS[index]!;
  const matched = index > 0;

  useEffect(() => {
    if (!walking || still) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % STEPS.length), 3400);
    return () => clearInterval(timer);
  }, [walking, still]);

  return (
    <div className="relative h-117.5 overflow-hidden rounded-3xl bg-wine md:h-147.5 md:rounded-[32px]">
      <svg viewBox="143 214 150 150" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full">
        <circle cx="218" cy="287" r="62" fill="#6b1326" />
        <circle cx="218" cy="287" r="36" fill="#861a30" />
        <path d={MAP_DOTS} fill="none" stroke="#e9a9b4" strokeOpacity=".55" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full" fill="none">
        <path
          d="M50 48Q66 32 83 35M50 48Q66 60 81 56"
          stroke="#e9a9b4"
          strokeOpacity=".5"
          strokeWidth="1.5"
          strokeDasharray="3 6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 48Q32 32 18 43"
          stroke={matched ? step.color : '#e9a9b4'}
          strokeWidth={matched ? 4 : 1.5}
          strokeDasharray={matched ? undefined : '3 6'}
          vectorEffect="non-scaling-stroke"
          className="transition-[stroke] duration-500"
        />
      </svg>

      {DONORS.map((donor, i) => {
        const chosen = i === 0 && matched;
        return (
          <div
            key={donor.name}
            aria-hidden
            className={cn(
              'absolute grid -translate-x-1/2 -translate-y-5.5 justify-items-center gap-1.25 text-sm font-semibold text-white transition-opacity duration-500',
              matched && !chosen && 'opacity-60',
            )}
            style={{ left: donor.left, top: donor.top }}
          >
            <span
              className={cn(
                'grid size-11 place-items-center rounded-full bg-white text-[15px] text-wine ring-4 transition duration-500',
                chosen ? 'text-ink ring-white' : 'ring-white/20',
              )}
              style={chosen ? { background: step.color } : undefined}
            >
              {donor.initials}
            </span>
            <span className="rounded-full bg-wine/80 px-2.25">{donor.name}</span>
          </div>
        );
      })}

      <div
        aria-hidden
        className="absolute top-[48%] left-1/2 grid size-19 -translate-1/2 place-items-center rounded-full bg-white text-[25px] font-bold text-rose-ink transition-shadow duration-500"
        style={{ boxShadow: `0 0 0 7px ${step.color}, 0 18px 40px rgb(20 2 7 / 0.6)` }}
      >
        O+
      </div>

      <div className="absolute inset-x-3.5 top-3.5 flex items-center gap-3.5 rounded-[20px] bg-white p-3.5 shadow-lg md:inset-x-6 md:top-6 md:p-4.5">
        <GroupBadge group="O+" className="max-lg:hidden" />
        <div className="flex-1">
          <h2 className="text-lg leading-tight font-semibold">Rahima Khatun</h2>
          <p className="text-sm text-slate">
            Savar, Dhaka
            <br />
            An example request
          </p>
        </div>
        <Pill tone={step.tone}>{step.name}</Pill>
      </div>

      <div className="absolute inset-x-3.5 bottom-3.5 rounded-[20px] bg-white p-3.5 shadow-lg md:inset-x-6 md:bottom-6 md:p-4.5">
        <div className="flex min-h-12.5 items-center gap-3.25">
          <Pill tone={step.tone} className="size-11 justify-center p-0 text-[15px]" aria-hidden>
            {step.badge}
          </Pill>
          <div>
            <p className="font-semibold">{step.title}</p>
            <p className="text-sm text-slate">{step.detail}</p>
          </div>
        </div>
        <div role="group" aria-label="Request status" className="mt-3.5 grid grid-cols-3 gap-2">
          {STEPS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setWalking(false);
              }}
              className={cn('grid min-h-11 content-start gap-1.75 pt-1.25 text-left text-sm font-semibold', i === index ? item.text : 'text-slate')}
            >
              <span
                className="block h-1.25 rounded-full transition-colors duration-300"
                style={{ background: i <= index ? step.color : '#e2e5ea' }}
              />
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
