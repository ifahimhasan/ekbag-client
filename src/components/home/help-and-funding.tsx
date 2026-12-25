'use client';

import { Lock, Sparkles, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { FUND_AMOUNTS } from '@/lib/funding';
import { taka } from '@/lib/format';
import { Messages } from '../assistant/messages';
import { ASSISTANT_NOTE, SUGGESTIONS, useAssistant } from '../assistant/use-assistant';
import { Reveal } from '../motion/reveal';
import { Button } from '../ui/button';
import { Chip } from '../ui/chip';

function AskCard() {
  const { messages, waiting, ask } = useAssistant([
    { role: 'user', text: 'How do I prepare?' },
    {
      role: 'assistant',
      text: 'Sleep well, eat a normal meal and drink extra water before you go. Bring an ID, and tell the staff about any medicine you take.',
    },
  ]);
  return (
    <Reveal className="flex flex-col rounded-[28px] bg-help-soft p-6 md:p-9">
      <div className="flex items-center gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-help text-white">
          <Sparkles size={21} aria-hidden />
        </span>
        <div>
          <h2 className="text-[27px] leading-tight font-semibold tracking-tight">Ask the assistant</h2>
          <p className="text-sm text-[#414957]">AI answers about giving blood</p>
        </div>
      </div>
      <div aria-live="polite" className="my-6 flex min-h-37.5 flex-1 flex-col gap-2.5 md:min-h-47.5">
        <Messages messages={messages.slice(-2)} waiting={waiting} />
      </div>
      <div className="no-scrollbar flex gap-2 max-md:-mx-6 max-md:overflow-x-auto max-md:px-6 max-md:py-0.5 md:flex-wrap">
        {SUGGESTIONS.map((question) => (
          <Chip
            key={question}
            disabled={waiting}
            onClick={() => ask(question)}
            className="shrink-0 rounded-full border-[#b9c9ef] text-[15px] hover:border-help hover:text-help"
          >
            {question}
          </Chip>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#414957]">{ASSISTANT_NOTE}</p>
    </Reveal>
  );
}

function FundCard() {
  const [amount, setAmount] = useState(500);
  return (
    <Reveal delay={0.1} className="flex flex-col rounded-[28px] bg-wait-soft p-6 md:p-9">
      <Wallet size={30} className="text-wait-ink" aria-hidden />
      <h2 className="mt-4.5 text-[31px] leading-tight font-semibold tracking-tight">Can&apos;t give blood? Help with funds</h2>
      <p className="mt-2.5 text-[#4f4636]">It pays for keeping donors and patients connected.</p>
      <div role="group" aria-label="Amount" className="my-6.5 grid grid-cols-2 gap-2.5">
        {FUND_AMOUNTS.map((value) => (
          <Chip key={value} selected={value === amount} onClick={() => setAmount(value)} className="min-h-14.5 text-[19px]">
            {taka(value)}
          </Chip>
        ))}
      </div>
      <Button asChild className="mt-auto">
        <Link href={`/funding?amount=${amount}`}>Give {taka(amount)}</Link>
      </Button>
      <p className="mt-3.25 flex items-center justify-center gap-1.75 text-sm text-[#4f4636]">
        <Lock size={15} aria-hidden />
        Secure payment, login needed
      </p>
    </Reveal>
  );
}

export const HelpAndFunding = () => (
  <section id="help" className="section bg-fog">
    <div className="page grid gap-5 md:grid-cols-[1.35fr_1fr]">
      <AskCard />
      <FundCard />
    </div>
  </section>
);
