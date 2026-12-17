'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PhoneButton, buttonClass } from '@/components/ui/Button';
import { Arrow } from '@/components/ui/Arrow';
import { specialtyGroups, treatmentShortTitles } from '@/content/specialties';
import { treatmentSlugs } from '@/content/treatment-slugs';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

const LINKS = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  { href: '/locations', key: 'locations' },
  { href: '/faq', key: 'faq' },
  { href: '/contact', key: 'contact' },
] as const;

/**
 * Mobile / tablet menu: a white sheet under the header. Opacity + transform only.
 * Escape closes, focus is trapped in the header (toggle + sheet), page content is inert.
 */
export function MenuOverlay({
  id,
  open,
  onClose,
  trapId,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
  trapId: string;
}) {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const locale = useLocale() as 'sq' | 'en';
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  // keep mounted during the exit transition
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  // open: mount first, then flip to the shown state on the next frame (enter transition)
  if (open && !mounted) setMounted(true);
  if (!open && shown) setShown(false);

  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => {
        setShown(true);
        rootRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }
    const timer = window.setTimeout(() => setMounted(false), 320);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const container = document.getElementById(trapId);
      if (!container) return;
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null);
      if (nodes.length === 0) return;
      const first = nodes[0]!;
      const last = nodes[nodes.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, trapId]);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      id={id}
      className={cn(
        'fixed inset-x-0 top-0 bottom-0 z-40 overflow-y-auto overscroll-contain bg-white pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-[env(safe-area-inset-bottom,0px)] transition-[opacity,transform] duration-300 ease-[var(--ease-drawer)] lg:pt-[calc(6rem+env(safe-area-inset-top,0px))]',
        shown ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0',
      )}
    >
      <div role="dialog" aria-label={t('menu')} className="container-x flex min-h-full flex-col pt-6 pb-10">
        <nav aria-label={t('mainNav')}>
          <p className="text-kicker text-teal">{t('treatments')}</p>
          <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {specialtyGroups.map((g) => (
              <div key={g.id}>
                <p className="text-[1.125rem] font-medium tracking-[-0.02em] text-navy">{g.title[locale]}</p>
                <ul className="mt-1.5">
                  {g.treatments.map((tid) => {
                    const slug = treatmentSlugs[tid][locale];
                    return (
                      <li key={tid}>
                        <Link
                          href={{ pathname: '/treatments/[slug]', params: { slug } }}
                          onClick={onClose}
                          className="flex min-h-11 items-center text-[0.9375rem] text-charcoal hover:text-teal"
                        >
                          {treatmentShortTitles[tid][locale]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/treatments" onClick={onClose} className="group mt-2 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-teal">
            {t('allTreatments')}
            <Arrow className="w-5" />
          </Link>

          <ul className="mt-6 border-t border-line">
            {LINKS.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={cn('flex min-h-14 items-center text-[1.5rem] font-medium tracking-[-0.03em]', active ? 'text-teal' : 'text-navy')}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/book-appointment" onClick={onClose} className={cn(buttonClass('primary'), 'w-full sm:w-auto')}>
            {tc('consult')}
          </Link>
          <PhoneButton className="w-full sm:w-auto" label={t('callAria', { phone: brand.phone })} />
        </div>
        <div className="mt-8 flex items-center justify-between">
          <p className="text-label text-charcoal">{t('language')}</p>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
