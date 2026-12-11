import { cn } from '@/lib/cn';

export const inputClass = (invalid?: boolean) =>
  cn(
    'w-full border-0 border-b bg-transparent px-0 py-3 text-[1rem] text-navy placeholder:text-charcoal/70',
    'transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)]',
    'focus:border-navy focus:shadow-[0_1px_0_var(--color-navy)] focus:outline-none focus-visible:outline-none',
    invalid ? 'border-alert' : 'border-line hover:border-charcoal',
  );

export function Field({
  id,
  label,
  hint,
  error,
  required,
  requiredLabel,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-label flex items-center gap-2 text-charcoal">
        {label}
        {required && (
          <span aria-hidden className="text-teal">
            *
          </span>
        )}
        {required && requiredLabel && <span className="sr-only">({requiredLabel})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-[0.8125rem] text-charcoal">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-[0.8125rem] text-alert">
          <span aria-hidden className="size-1.5 rounded-full bg-alert" />
          {error}
        </p>
      )}
    </div>
  );
}
