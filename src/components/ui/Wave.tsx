import { cn } from '@/lib/cn';

/**
 * Brand wave – a long, calm curve used at selected section transitions.
 * The SVG fills with `currentColor`; set the color of the section that follows.
 */
export function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn('block h-[clamp(2rem,5vw,5rem)] w-full', flip && 'rotate-180', className)}
    >
      <path d="M0 80V46C240 6 480 -6 760 18c260 22 460 44 680 10V80Z" fill="currentColor" />
      <path d="M0 46C240 6 480 -6 760 18c260 22 460 44 680 10" fill="none" stroke="var(--color-ice)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" opacity="0.9" />
    </svg>
  );
}

/** Thin concentric arcs – a quiet decorative echo of the logo ring. */
export function Arcs({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" fill="none" className={cn('pointer-events-none', className)}>
      <circle cx="200" cy="200" r="199" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.6" />
    </svg>
  );
}
