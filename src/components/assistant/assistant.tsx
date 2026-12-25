'use client';

import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Chip } from '../ui/chip';
import { controlClass } from '../ui/field';
import { Messages } from './messages';
import { ASSISTANT_NOTE, SUGGESTIONS, useAssistant } from './use-assistant';

/** The chat button in the corner of every page. */
export function Assistant({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const { messages, waiting, ask } = useAssistant([{ role: 'assistant', text: 'Hi. Ask me anything about giving blood.' }]);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [messages, waiting]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => button.current?.focus());
  }

  function send(event: FormEvent) {
    event.preventDefault();
    ask(draft);
    setDraft('');
  }

  if (!open) {
    return (
      <Button
        ref={button}
        variant="help"
        aria-label="Ask the assistant"
        onClick={() => setOpen(true)}
        className={cn(
          'fixed right-4 bottom-21.5 z-30 rounded-full px-4 shadow-[0_14px_30px_-10px_rgb(36_86_201/.7)] md:right-5.5 md:bottom-5.5 md:px-5.5',
          className,
        )}
      >
        <MessageCircle size={19} aria-hidden />
        <span className="max-md:hidden">Ask</span>
      </Button>
    );
  }

  return (
    <section
      aria-label="Assistant"
      onKeyDown={(event) => event.key === 'Escape' && close()}
      className="fixed right-3 bottom-3 z-40 flex h-140 max-h-[calc(100dvh-1.5rem)] w-96 max-w-[calc(100vw-1.5rem)] animate-rise flex-col overflow-hidden rounded-3xl bg-white shadow-[0_34px_80px_-24px_rgb(16_28_64/.5),0_0_0_1px_var(--color-line)] md:right-5.5 md:bottom-5.5"
    >
      <div className="flex items-center gap-3 bg-help px-4.5 py-4 text-white">
        <span className="grid size-10 place-items-center rounded-full bg-white text-help">
          <Sparkles size={20} aria-hidden />
        </span>
        <div className="flex-1">
          <h2 className="font-semibold">Ask the assistant</h2>
          <p className="text-sm text-[#d6e1fb]">AI answers about giving blood</p>
        </div>
        <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-xl hover:bg-white/15">
          <X size={21} aria-hidden />
        </button>
      </div>

      <div ref={list} aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-help-soft p-4.5">
        <Messages messages={messages} waiting={waiting} />
      </div>

      <div className="grid gap-2.5 px-3.5 pt-3 pb-3.5">
        <div className="no-scrollbar -mx-3.5 flex gap-2 overflow-x-auto px-3.5 py-0.5">
          {SUGGESTIONS.map((question) => (
            <Chip key={question} disabled={waiting} onClick={() => ask(question)} className="shrink-0 rounded-full border-[#b9c9ef] text-sm">
              {question}
            </Chip>
          ))}
        </div>
        <form onSubmit={send} className="flex gap-2">
          <input
            ref={input}
            aria-label="Your question"
            placeholder="Type a question"
            maxLength={500}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className={controlClass}
          />
          <Button type="submit" variant="help" aria-label="Send" disabled={waiting || !draft.trim()} className="px-4">
            <Send size={19} aria-hidden />
          </Button>
        </form>
        <p className="text-[13px] text-slate">{ASSISTANT_NOTE}</p>
      </div>
    </section>
  );
}
