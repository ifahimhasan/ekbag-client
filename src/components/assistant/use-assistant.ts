'use client';

import { useState } from 'react';
import { api, errorMessage } from '@/lib/api';

export interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export const SUGGESTIONS = [
  'How do I prepare?',
  'Can I donate?',
  'How long does it take?',
  'What do I do afterwards?',
  'Can I donate with a tattoo?',
];

export const ASSISTANT_NOTE = 'General information only. For your own health, talk to a doctor.';

/** Keeps one conversation with the assistant. */
export function useAssistant(start: Message[] = []) {
  const [messages, setMessages] = useState(start);
  const [waiting, setWaiting] = useState(false);

  async function ask(question: string) {
    const text = question.trim().slice(0, 500);
    if (!text || waiting) return;
    const conversation = [...messages, { role: 'user' as const, text }];
    setMessages(conversation);
    setWaiting(true);
    try {
      const { answer } = await api<{ answer: string }>('/assistant', { method: 'POST', body: { messages: conversation.slice(-9) } });
      setMessages([...conversation, { role: 'assistant', text: answer }]);
    } catch (error) {
      setMessages([...conversation, { role: 'assistant', text: errorMessage(error) }]);
    } finally {
      setWaiting(false);
    }
  }

  return { messages, waiting, ask };
}
