import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { legalNav } from '@/config/navigation';
import { locations } from '@/config/locations';
import { brand } from '@/config/brand';
import { KneeMark, Logo } from '@/components/brand/Logo';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { ButtonLink, PhoneButton, telHref } from '@/components/ui/Button';
import { specialtyGroups, treatmentShortTitles } from '@/content/specialties';
import { treatmentSlugs } from '@/content/treatment-slugs';
import { cn } from '@/lib/cn';

const PAGES = [
  { href: '/about', key: 'about' },
  { href: '/treatments', key: 'allTreatments' },
  { href: '/locations', key: 'locations' },
  { href: '/faq', key: 'faq' },
  { href: '/contact', key: 'contact' },
  { href: '/book-appointment', key: 'book' },
] as const;

export async function Footer() {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');
  const tc = await getTranslations('common');
  const locale = (await getLocale()) as 'sq' | 'en';
  const year = new Date().getFullYear();
  const linkCls = 'inline-flex min-h-10 items-center text-[0.9375rem] text-ice transition-colors hover:text-white';

  return (
    <footer id="site-footer" className="on-dark relative px-2 pb-2 text-ice lg:px-3 lg:pb-3">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-navy pb-28 lg:rounded-[var(--radius-frame)] lg:pb-10">
        <KneeMark tone="ice" strokeWidth={0.6} className="pointer-events-none absolute -top-40 -right-40 size-[42rem] opacity-[0.07]" />
        <div className="container-x relative">
          {/* closing call to action */}
          <div className="flex flex-col gap-8 border-b border-navy-line pt-10 pb-14 lg:flex-row lg:items-end lg:justify-between lg:pt-14 lg:pb-20">
            <div>
              <p className="text-kicker flex items-center gap-2.5 text-ice"><span aria-hidden className="size-1.5 rotate-45 bg-ice" />{tc('cities')}</p>
              <p className="text-display mt-4 max-w-[12ch] text-white">{tc('consult')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book-appointment" variant="light" arrow>
                {tc('consult')}
              </ButtonLink>
              <PhoneButton variant="glass" label={tn('callAria', { phone: brand.phone })} />
            </div>
          </div>

          <div className="grid-12 gap-y-12 pt-14 lg:pt-20">
            <div className="col-span-4 lg:col-span-4">
              <Logo tone="light" />
              <p className="mt-7 max-w-sm text-[0.9375rem] leading-relaxed">{t('description')}</p>
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex min-h-11 items-center gap-3 text-[0.9375rem] text-white"
              >
                <InstagramIcon className="size-5" />
                <span className="link-underline">@dr.qendrimhajdari</span>
                <span className="sr-only">{tc('opensInNewTab')}</span>
              </a>
            </div>

            <nav aria-label={tn('treatments')} className="col-span-4 sm:col-span-2 lg:col-span-3 lg:col-start-6">
              <h2 className="text-caps mb-5 font-sans text-white">{tn('treatments')}</h2>
              <ul>
                {specialtyGroups.flatMap((g) => g.treatments).map((id) => (
                  <li key={id}>
                    <Link href={{ pathname: '/treatments/[slug]', params: { slug: treatmentSlugs[id][locale] } }} className={linkCls}>
                      {treatmentShortTitles[id][locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={tn('footerNav')} className="col-span-4 sm:col-span-2 lg:col-span-2">
              <h2 className="text-caps mb-5 font-sans text-white">{t('navigation')}</h2>
              <ul>
                {PAGES.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkCls}>
                      {tn(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-4 lg:col-span-2">
              <h2 className="text-caps mb-5 font-sans text-white">{t('contact')}</h2>
              <a href={telHref()} className="font-num tap-area text-[1.0625rem] text-white hover:text-ice">
                {brand.phone}
              </a>
              <ul className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed">
                {locations.map((l) => (
                  <li key={l.id}>
                    <p className="text-white">{l.name}</p>
                    <p>
                      {l.address ? `${l.address}, ` : ''}
                      {l.city[locale]}
                    </p>
                  </li>
                ))}
              </ul>
              {brand.email ? (
                <a href={`mailto:${brand.email}`} className="link-underline mt-5 inline-block break-all text-white">
                  {brand.email}
                </a>
              ) : (
                <Link href="/contact" className="link-underline-static mt-5 inline-block text-white">
                  {t('writeUs')}
                </Link>
              )}
            </div>
          </div>

          <p className="mt-16 max-w-3xl border-l border-teal pl-5 text-[0.8125rem] leading-relaxed">
            {tc('medicalDisclaimer')} {tc('emergencyNotice')}
          </p>

          <div className="mt-12 flex flex-col gap-4 border-t border-navy-line pt-6 text-[0.8125rem] lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {brand.displayName}. {t('rights')}
            </p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-1">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={cn(linkCls, 'text-[0.8125rem]')}>
                    {tn(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <LanguageSwitcher tone="light" />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
