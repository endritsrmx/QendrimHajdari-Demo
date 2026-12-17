import { cn } from '@/lib/cn';
import { medicalIcons, type MedicalIconName } from './medical-paths';

/**
 * Line icon from the practice's medical icon set. `badge` sets it inside a white (or tinted) circle
 * the way the set is drawn; without it the bare glyph inherits the text colour.
 */
export function MedicalIcon({
  name,
  className,
  badge,
  title,
}: {
  name: MedicalIconName;
  className?: string;
  /** 'white' | 'tint' circle behind the glyph */
  badge?: 'white' | 'tint';
  title?: string;
}) {
  const svg = (
    <svg viewBox="0 0 864 864" aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} className={cn('shrink-0', badge ? 'size-[88%]' : className)}>
      {title && <title>{title}</title>}
      <path d={medicalIcons[name]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
  if (!badge) return svg;
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-full text-teal', badge === 'white' ? 'bg-white' : 'bg-tint', className)}>{svg}</span>
  );
}
