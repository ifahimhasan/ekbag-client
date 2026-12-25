import { cn } from '@/lib/utils';

export function GroupBadge({ group, className }: { group: string; className?: string }) {
  return (
    <span
      className={cn(
        'relative grid size-14 shrink-0 place-items-center rounded-2xl bg-rose text-[21px] font-bold tracking-tight text-rose-ink',
        className,
      )}
    >
      <span className="sr-only">Blood group </span>
      {group}
    </span>
  );
}
