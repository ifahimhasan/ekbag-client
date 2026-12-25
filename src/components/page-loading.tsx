import { LogoMark } from '@/components/layout/logo';

export default function PageLoading() {
  return (
    <div role="status" className="grid min-h-[60dvh] flex-1 place-items-center">
      <span className="animate-pulse">
        <LogoMark height={52} />
      </span>
      <span className="sr-only">Loading</span>
    </div>
  );
}
