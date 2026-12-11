'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Phone } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { buttonClass, telHref } from '@/components/ui/Button';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';

/**
 * Sticky quick actions at the bottom edge: phone · Prishtinë & Gjilan · consultation.
 * Appears once the hero has scrolled away, steps aside near the footer and on the booking/contact pages.
 */
export function QuickBar() {
  const t = useTranslations('common');
  const tn = useTranslations('nav');
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hiddenRoute = pathname === '/book-appointment' || pathname === '/contact';

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    let footerVisible = false;
    function update() {
      setVisible(window.scrollY > window.innerHeight * 0.55 && !footerVisible);
    }
    const io = footer
      ? new IntersectionObserver(([entry]) => {
          footerVisible = !!entry?.isIntersecting;
          update();
        })
      : null;
    if (footer && io) io.observe(footer);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      io?.disconnect();
    };
  }, [pathname]);

  if (hiddenRoute) return null;

  return (
    <div
      id="quick-bar"
      role="region"
      aria-label={t('quickActions')}
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-[var(--ease-drawer)] lg:pb-6',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0',
      )}
    >
      <div className="bar-material pointer-events-auto flex w-full max-w-[34rem] items-center gap-2 rounded-full p-1.5 lg:w-auto lg:max-w-none lg:gap-1">
        <a
          href={telHref()}
          aria-label={tn('callAria', { phone: brand.phone })}
          className="pressable flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full px-4 text-navy hover:bg-tint lg:flex-none lg:px-5"
        >
          <Phone aria-hidden className="size-4 text-teal" strokeWidth={1.75} />
          <span className="text-[0.875rem] font-medium sm:hidden">{t('call')}</span>
          <span className="font-num hidden text-[0.875rem] sm:inline">{brand.phone}</span>
        </a>
        <span aria-hidden className="hidden h-6 w-px bg-line lg:block" />
        <Link
          href="/locations"
          className="hidden min-h-12 items-center gap-2 rounded-full px-5 text-[0.875rem] text-charcoal transition-colors hover:bg-tint hover:text-navy lg:flex"
        >
          <MapPin aria-hidden className="size-4 text-teal" strokeWidth={1.75} />
          {t('cities')}
        </Link>
        <Link href="/book-appointment" className={cn(buttonClass('primary'), 'flex-[1.4] px-5 text-[0.875rem] lg:flex-none')}>
          {t('consult')}
        </Link>
      </div>
    </div>
  );
}
