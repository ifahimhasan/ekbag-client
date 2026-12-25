import { Phone } from 'lucide-react';

export const EmergencyBar = () => (
  <div className="bg-ink text-sm text-white">
    <div className="page flex min-h-9.5 items-center justify-center gap-2 text-center">
      <Phone size={15} aria-hidden />
      <span>
        Medical emergency? Call{' '}
        <a href="tel:999" className="font-bold underline-offset-2 hover:underline">
          999
        </a>{' '}
        first.
      </span>
    </div>
  </div>
);
