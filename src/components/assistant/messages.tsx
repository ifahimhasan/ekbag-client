import { cn } from '@/lib/utils';
import type { Message } from './use-assistant';

export function Messages({ messages, waiting }: { messages: Message[]; waiting: boolean }) {
  return (
    <>
      {messages.map((message, index) => (
        <p
          key={index}
          className={cn(
            'max-w-[88%] animate-rise px-4 py-2.75 text-[15px] whitespace-pre-line',
            message.role === 'user'
              ? 'self-end rounded-[18px] rounded-br-[5px] bg-help text-white'
              : 'self-start rounded-[18px] rounded-bl-[5px] bg-white',
          )}
        >
          {message.text}
        </p>
      ))}
      {waiting && (
        <p className="flex gap-1.5 self-start rounded-[18px] rounded-bl-[5px] bg-white px-4 py-4">
          <span className="sr-only">The assistant is writing</span>
          {[0, 150, 300].map((delay) => (
            <span key={delay} className="size-2 animate-bounce rounded-full bg-help/50" style={{ animationDelay: `${delay}ms` }} />
          ))}
        </p>
      )}
    </>
  );
}
