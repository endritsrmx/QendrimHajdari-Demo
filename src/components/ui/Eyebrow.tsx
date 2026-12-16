import { cn } from '@/lib/cn';

/** Small sentence-case label above a heading, led by a teal diamond. */
export function Eyebrow({ children, className, tone = 'dark' }: { children: React.ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={cn('text-kicker flex items-center gap-2.5', tone === 'dark' ? 'text-navy' : 'text-white', className)}>
      <span aria-hidden className={cn('size-1.5 shrink-0 rotate-45', tone === 'dark' ? 'bg-teal' : 'bg-ice')} />
      {children}
    </p>
  );
}
