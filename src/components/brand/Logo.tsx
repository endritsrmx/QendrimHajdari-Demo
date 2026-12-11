import { cn } from '@/lib/cn';

/**
 * Brand signature: a knee joint (sagittal view) inside a circle.
 * Femur with its rounded condyle above, the tibial plateau below, the patella in front –
 * drawn as one continuous, even line so it stays crisp from favicon to footer.
 */
export const KNEE_PATHS = {
  ring: 'M32 3a29 29 0 1 1 0 58a29 29 0 1 1 0-58Z',
  femur: 'M27 3.5V20.2C24.9 22 24 24.6 24.5 27.6C25.3 32 29 34.6 33 34.6C37.6 34.6 41 31.3 41 27C41 23.5 39.3 21.1 37 19.7V3.5',
  tibia: 'M25.5 60.2V45.6C23.8 44.7 23.4 42.7 24.6 41.3C25.4 40.4 26.6 40.1 28 40.1H38.6C40.6 40.1 41.8 41.4 41.4 43.1C41 44.7 39.6 45.7 38.4 46.1V60.5',
  patella: 'M46.4 20.6C48.8 21.7 49.9 25.1 49.3 28.7C48.8 31.9 47 33.9 45.3 33.3C43.8 32.7 43.4 29.7 43.9 26.5C44.4 23.3 45 20.3 46.4 20.6Z',
};

export function KneeMark({
  className,
  tone = 'teal',
  title,
  strokeWidth = 2.2,
  draw = false,
}: {
  className?: string;
  tone?: 'teal' | 'light' | 'ice';
  title?: string;
  strokeWidth?: number;
  /** stroke-draw animation classes (used by the intro) */
  draw?: boolean;
}) {
  const stroke = { teal: 'var(--color-teal)', light: 'var(--color-white)', ice: 'var(--color-ice)' }[tone];
  const common = {
    stroke,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
    pathLength: draw ? 1 : undefined,
  };
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('shrink-0 overflow-visible', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={KNEE_PATHS.ring} {...common} className={draw ? 'qh-draw' : undefined} />
      <path d={KNEE_PATHS.femur} {...common} className={draw ? 'qh-draw qh-draw-2' : undefined} />
      <path d={KNEE_PATHS.tibia} {...common} className={draw ? 'qh-draw qh-draw-2' : undefined} />
      <path d={KNEE_PATHS.patella} {...common} className={draw ? 'qh-draw qh-draw-3' : undefined} />
    </svg>
  );
}

/** «— ORTOPED —» with fine teal hairlines left and right, as on the practice flyer. */
export function Specialty({ tone = 'dark', className, label = 'Ortoped' }: { tone?: 'dark' | 'light'; className?: string; label?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span aria-hidden className={cn('h-px w-4 shrink-0', tone === 'dark' ? 'bg-teal' : 'bg-ice')} />
      <span className={cn('text-[0.625rem] font-semibold tracking-[0.32em] uppercase leading-none', tone === 'dark' ? 'text-charcoal' : 'text-ice')}>
        {label}
      </span>
      <span aria-hidden className={cn('h-px w-4 shrink-0', tone === 'dark' ? 'bg-teal' : 'bg-ice')} />
    </span>
  );
}

/** Horizontal lockup: knee mark + wordmark. */
export function Logo({ tone = 'dark', className, compact = false }: { tone?: 'dark' | 'light'; className?: string; compact?: boolean }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <KneeMark tone={tone === 'dark' ? 'teal' : 'ice'} className={cn('transition-[width,height] duration-300', compact ? 'size-9' : 'size-10 lg:size-11')} />
      <span className="flex flex-col items-start gap-1.5">
        <span
          className={cn(
            'font-serif text-[1.1875rem] leading-none font-medium tracking-[-0.01em] whitespace-nowrap lg:text-[1.3125rem]',
            tone === 'dark' ? 'text-navy' : 'text-white',
          )}
        >
          Dr. Qëndrim Hajdari
        </span>
        <Specialty tone={tone} />
      </span>
    </span>
  );
}
