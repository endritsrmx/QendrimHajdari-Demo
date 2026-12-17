'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown, Phone } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { Logo } from '@/components/brand/Logo';
import { MenuButton } from '@/components/navigation/MenuButton';
import { MenuOverlay } from '@/components/navigation/MenuOverlay';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { setScrollLocked } from '@/components/animations/MotionProvider';
import { buttonClass, telHref } from '@/components/ui/Button';
import { Arrow } from '@/components/ui/Arrow';
import { specialtyGroups, treatmentShortTitles } from '@/content/specialties';
import { treatmentSlugs } from '@/content/treatment-slugs';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/about', key: 'about' },
  { href: '/locations', key: 'locations' },
  { href: '/contact', key: 'contact' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale() as 'sq' | 'en';
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const ddRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    setScrollLocked(open);
    const outside = [document.getElementById('main-content'), document.getElementById('site-footer'), document.getElementById('quick-bar')];
    outside.forEach((el) => el && (el.inert = open));
    return () => {
      if (open) setScrollLocked(false);
    };
  }, [open]);

  // dropdown: Escape + outside click
  useEffect(() => {
    if (!dropdown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdown(false);
        ddRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [dropdown]);

  // close menus on route change (derived during render)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setDropdown(false);
  }

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    setDropdown(true);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = window.setTimeout(() => setDropdown(false), 160);
  };

  const treatmentsActive = pathname.startsWith('/treatments');

  return (
    <header id="site-header" className="fixed inset-x-0 top-0 z-50 transition-opacity duration-300">
      <div
        className="relative z-50 px-[max(0.75rem,env(safe-area-inset-left,0px))] pt-[calc(0.75rem+env(safe-area-inset-top,0px))] transition-[padding] duration-300 lg:px-6 lg:pt-[calc(1.25rem+env(safe-area-inset-top,0px))]"
        style={scrolled ? { paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))' } : undefined}
      >
        <div
          className={cn(
            'mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 rounded-full bg-white/95 pr-2 pl-4 backdrop-blur-md transition-shadow duration-300 lg:h-[4.25rem] lg:gap-8 lg:pl-6',
            scrolled || dropdown || open ? 'shadow-[0_0_0_1px_var(--color-line),0_18px_40px_-24px_rgb(12_77_106/0.45)]' : 'shadow-[0_10px_30px_-18px_rgb(9_61_85/0.5)]',
          )}
        >
          <Link href="/" aria-label={t('homeLink')} className="shrink-0 rounded-md" onClick={() => setOpen(false)}>
            <Logo compact />
          </Link>

          <nav aria-label={t('mainNav')} className={cn('hidden lg:block', open && 'invisible')}>
            <ul className="flex items-center gap-1 xl:gap-3">
              <li ref={ddRef} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                <button
                  type="button"
                  aria-expanded={dropdown}
                  aria-controls="specialties-menu"
                  onClick={() => setDropdown((v) => !v)}
                  className={cn(
                    'inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[0.875rem] font-medium transition-colors',
                    treatmentsActive || dropdown ? 'bg-tint text-teal' : 'text-navy hover:bg-tint',
                  )}
                >
                  {t('treatments')}
                  <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-200', dropdown && 'rotate-180')} strokeWidth={1.75} />
                </button>
                <div
                  id="specialties-menu"
                  data-open={dropdown}
                  className="nav-dropdown absolute top-full left-1/2 w-[min(60rem,calc(100vw-3rem))] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-30px_rgb(12_77_106/0.35)]">
                    <div className="grid grid-cols-4 gap-px bg-line">
                      {specialtyGroups.map((g) => (
                        <div key={g.id} className="bg-white p-6">
                          <p className="text-[1.0625rem] font-medium tracking-[-0.02em] text-navy">{g.title[locale]}</p>
                          <ul className="mt-4 space-y-1">
                            {g.treatments.map((id) => (
                              <li key={id}>
                                <Link
                                  href={{ pathname: '/treatments/[slug]', params: { slug: treatmentSlugs[id][locale] } }}
                                  className="group flex min-h-10 items-center justify-between gap-3 text-[0.875rem] leading-snug text-charcoal transition-colors hover:text-teal"
                                >
                                  {treatmentShortTitles[id][locale]}
                                  <Arrow className="w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-6 bg-tint px-6 py-4">
                      <p className="text-[0.875rem] text-charcoal">{t('specialtiesMenu')}</p>
                      <Link href="/treatments" className="group inline-flex items-center gap-2 text-[0.875rem] font-medium text-teal">
                        <span className="link-underline">{t('allTreatments')}</span>
                        <Arrow className="w-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              {NAV.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.875rem] font-medium transition-colors',
                        active ? 'bg-tint text-teal' : 'text-navy hover:bg-tint',
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher className="hidden sm:flex" />
            <a
              href={telHref()}
              aria-label={t('callAria', { phone: brand.phone })}
              className={cn(
                'pressable inline-flex size-11 items-center justify-center rounded-full bg-tint text-teal hover:bg-ice/60',
                'wide:w-auto wide:gap-2.5 wide:px-4',
                open && 'invisible',
              )}
            >
              <Phone aria-hidden className="size-4" strokeWidth={1.75} />
              <span className="font-num hidden text-[0.875rem] text-navy wide:inline">{brand.phone}</span>
            </a>
            <Link
              href="/book-appointment"
              className={cn(buttonClass('primary'), 'hidden min-h-11 bg-navy px-5 text-[0.875rem] hover:bg-navy-deep xl:inline-flex', open && 'invisible')}
            >
              {t('book')}
            </Link>
            <MenuButton
              ref={buttonRef}
              open={open}
              onClick={() => (open ? close() : setOpen(true))}
              label={open ? t('closeMenu') : t('openMenu')}
              text={open ? t('close') : t('menu')}
              controls="site-menu"
              className="xl:hidden"
            />
          </div>
        </div>
      </div>
      <MenuOverlay id="site-menu" trapId="site-header" open={open} onClose={close} />
    </header>
  );
}
