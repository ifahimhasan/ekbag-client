'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { donorsFor, listGroups, patientsFor } from '@/lib/blood';
import { BLOOD_GROUPS, type BloodGroup } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Reveal } from '../motion/reveal';

type Side = 'donor' | 'patient';

const center = (group: BloodGroup) => 22 + BLOOD_GROUPS.indexOf(group) * 56;
const curve = (donor: BloodGroup, patient: BloodGroup) =>
  `M0 ${center(donor)}C45 ${center(donor)} 55 ${center(patient)} 100 ${center(patient)}`;
const ALL_LINES = BLOOD_GROUPS.flatMap((donor) => patientsFor(donor).map((patient) => curve(donor, patient))).join('');

/** Featured: which group can give to which, drawn as lines between donors and patients. */
export function BloodMatch() {
  const [side, setSide] = useState<Side>('donor');
  const [group, setGroup] = useState<BloodGroup>('O+');
  const matches = side === 'donor' ? patientsFor(group) : donorsFor(group);

  const column = (columnSide: Side) => (
    <div className="grid gap-3">
      {BLOOD_GROUPS.map((item) => {
        const chosen = columnSide === side && item === group;
        const match = columnSide !== side && matches.includes(item);
        return (
          <button
            key={item}
            type="button"
            aria-pressed={chosen}
            aria-label={`${item} ${columnSide}`}
            onClick={() => {
              setSide(columnSide);
              setGroup(item);
            }}
            className={cn(
              'rounded-xl border border-[#4a7f76] text-[17px] font-bold text-[#d5e9e4] transition duration-200 hover:border-white',
              chosen && 'border-white bg-white text-forest',
              match && 'border-[#5ee0be] bg-[#5ee0be] text-forest',
            )}
          >
            {item}
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="section bg-forest text-white">
      <div className="page grid items-center gap-8 md:grid-cols-[.85fr_1fr] lg:gap-22">
        <Reveal>
          <h2 className="heading">One blood group can help many others</h2>
          <p className="lead text-[#bfddd6]">Tap a group on either side. Green lines show every safe match for red cells.</p>
          <div className="mt-8 border-t border-[#2b625a] pt-6.5">
            <p aria-live="polite" className="min-h-17 text-[25px] leading-snug font-semibold tracking-tight">
              {side === 'donor'
                ? `${group} donors can give to ${listGroups(matches)}.`
                : `${group} patients can receive from ${listGroups(matches)}.`}
            </p>
            <p className="mt-3 text-[15px] text-[#bfddd6]">The hospital always tests the match again before giving blood.</p>
          </div>
        </Reveal>
        <div>
          <div className="mb-3.5 flex justify-between font-semibold">
            <span>Donor</span>
            <span>Patient</span>
          </div>
          <div className="grid h-109 grid-cols-[72px_1fr_72px]">
            {column('donor')}
            <svg viewBox="0 0 100 436" preserveAspectRatio="none" aria-hidden className="h-109 w-full" fill="none">
              <path d={ALL_LINES} stroke="#2b625a" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
              {matches.map((match) => (
                <motion.path
                  key={`${side}${group}${match}`}
                  d={side === 'donor' ? curve(group, match) : curve(match, group)}
                  stroke="#5ee0be"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                />
              ))}
            </svg>
            {column('patient')}
          </div>
        </div>
      </div>
    </section>
  );
}
