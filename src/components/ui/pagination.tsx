import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';
import { Chip } from './chip';

interface Props {
  page: number;
  pages: number;
  total: number;
  limit: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pages, total, limit, onChange }: Props) {
  if (pages < 2) return null;
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => first + i);

  return (
    <nav aria-label="Pages" className="mt-6 flex flex-wrap items-center justify-between gap-3.5">
      <span className="text-sm text-slate">
        {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total}
      </span>
      <div className="flex gap-1.5">
        <Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}>
          <ChevronLeft size={20} aria-hidden />
        </Button>
        {numbers.map((number) => (
          <Chip
            key={number}
            selected={number === page}
            aria-current={number === page ? 'page' : undefined}
            aria-label={`Page ${number}`}
            className="min-w-11 px-0"
            onClick={() => onChange(number)}
          >
            {number}
          </Chip>
        ))}
        <Button variant="outline" size="icon" aria-label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)}>
          <ChevronRight size={20} aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
