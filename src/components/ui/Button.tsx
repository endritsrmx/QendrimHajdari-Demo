import type { ComponentProps, ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';
import { Arrow } from './Arrow';

type Variant = 'primary' | 'secondary' | 'light' | 'outline-light' | 'glass' | 'navy' | 'text';

const base =
  'pressable group inline-flex min-h-12 items-center justify-center gap-3 rounded-full text-[0.9375rem] font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-teal px-6 py-3 text-white hover:bg-teal-hover',
  secondary: 'px-6 py-3 text-teal shadow-[inset_0_0_0_1px_var(--color-teal)] hover:bg-tint',
  light: 'bg-white px-6 py-3 text-navy hover:bg-tint',
  'outline-light': 'px-6 py-3 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.45)] hover:bg-white/10',
  glass: 'glass px-6 py-3 text-white hover:bg-white/20',
  navy: 'bg-navy px-6 py-3 text-white hover:bg-navy-deep',
  text: 'min-h-11 gap-2 rounded-none px-0 text-teal',
};

const arrowChip: Record<Variant, string> = {
  primary: 'bg-white/15',
  navy: 'bg-white/15',
  secondary: 'bg-tint',
  light: 'bg-navy text-white',
  'outline-light': 'bg-white/15',
  glass: 'bg-white text-navy',
  text: '',
};

export const buttonClass = (variant: Variant = 'primary', className?: string) => cn(base, variants[variant], className);

/** E.164 tel: href from a display number, e.g. "+383 45 592 399" → "tel:+38345592399" */
export const telHref = (phone: string = brand.phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;

type LinkProps = ComponentProps<typeof Link>;

export function ButtonLink({
  variant = 'primary',
  arrow,
  className,
  children,
  ...props
}: LinkProps & { variant?: Variant; arrow?: boolean; children: ReactNode }) {
  return (
    <Link {...props} className={buttonClass(variant, cn((arrow ?? variant === 'primary') && variant !== 'text' && 'pr-1.5', className))}>
      <span className={variant === 'text' ? 'link-underline pb-0.5' : undefined}>{children}</span>
      {(arrow ?? variant === 'primary') &&
        (variant === 'text' ? (
          <Arrow />
        ) : (
          <span aria-hidden className={cn('grid size-9 place-items-center rounded-full', arrowChip[variant])}>
            <Arrow className="w-4" />
          </span>
        ))}
    </Link>
  );
}

/** Phone pill with icon – always a real tel: link. */
export function PhoneButton({
  variant = 'secondary',
  className,
  label,
  phone = brand.phone,
}: {
  variant?: Variant;
  className?: string;
  /** accessible label, e.g. "Call Dr. Qëndrim Hajdari on …" */
  label?: string;
  phone?: string;
}) {
  return (
    <a href={telHref(phone)} aria-label={label} className={buttonClass(variant, className)}>
      <Phone aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
      <span className="font-num text-[0.9375rem]">{phone}</span>
    </a>
  );
}

export function ExternalButton({
  variant = 'secondary',
  className,
  children,
  newTabLabel,
  ...props
}: ComponentProps<'a'> & { variant?: Variant; newTabLabel?: string }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      <span className={variant === 'text' ? 'link-underline pb-0.5' : undefined}>
        {children}
        {newTabLabel && <span className="sr-only"> {newTabLabel}</span>}
      </span>
      <Arrow direction="up-right" className="w-4" />
    </a>
  );
}
