import type { Status } from '@/lib/types';
import { cn } from '@/lib/utils';

const STYLE: Record<Status, { bar: string; text: string }> = {
  pending: { bar: 'bg-wait', text: 'text-wait-ink' },
  inprogress: { bar: 'bg-help', text: 'text-help' },
  done: { bar: 'bg-safe', text: 'text-safe' },
  canceled: { bar: 'bg-[#7c8594]', text: 'text-[#414957]' },
};

export function StatusSteps({ status }: { status: Status }) {
  const canceled = status === 'canceled';
  const steps = ['Pending', 'In progress', canceled ? 'Canceled' : 'Done'];
  const current = canceled ? 2 : ['pending', 'inprogress', 'done'].indexOf(status);
  return (
    <ol className="mt-7.5 grid grid-cols-3 gap-2 text-[15px] font-semibold">
      {steps.map((name, index) => {
        const filled = canceled ? index === 2 : index <= current;
        return (
          <li
            key={name}
            aria-current={index === current ? 'step' : undefined}
            className={index === current ? STYLE[status].text : 'text-slate'}
          >
            <span className={cn('mb-2.25 block h-1.5 rounded-full', filled ? STYLE[status].bar : 'bg-line')} />
            {name}
          </li>
        );
      })}
    </ol>
  );
}
