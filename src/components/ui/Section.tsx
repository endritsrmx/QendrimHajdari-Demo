import { cn } from '@/lib/cn';

type Tone = 'mist' | 'tint' | 'white' | 'navy' | 'ivory' | 'sand' | 'slate';

/** Legacy tone names (ivory / sand / slate) map onto the teal system. */
const BG: Record<Tone, string> = {
  mist: 'bg-mist',
  ivory: 'bg-mist',
  tint: 'bg-tint',
  sand: 'bg-tint',
  white: 'bg-white',
  navy: 'bg-navy text-ice on-dark',
  slate: 'bg-navy text-ice on-dark',
};

export function Section({
  children,
  className,
  tone = 'mist',
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('section-y relative', BG[tone], className)}>
      {children}
    </section>
  );
}
