import { cn } from '@/lib/cn';

/** Small kicker above a heading: a short teal hairline + tracked caps (echoes «— ORTOPED —»). */
export function Eyebrow({ children, className, tone = 'dark' }: { children: React.ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={cn('text-kicker flex items-center gap-3', tone === 'dark' ? 'text-teal' : 'text-ice', className)}>
      <span aria-hidden className={cn('h-px w-6 shrink-0', tone === 'dark' ? 'bg-teal' : 'bg-ice')} />
      {children}
    </p>
  );
}
