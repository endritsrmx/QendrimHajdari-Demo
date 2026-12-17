import { getLocale, getTranslations } from 'next-intl/server';
import { MapPin, Plus } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { ButtonLink, PhoneButton } from '@/components/ui/Button';
import { media } from '@/content/media';
import { brand } from '@/config/brand';
import { locations } from '@/config/locations';
import { specialtyGroups } from '@/content/specialties';
import { cn } from '@/lib/cn';
import { MedicalIcon } from '@/components/icons/MedicalIcon';

/**
 * Full-bleed photographic hero inside a rounded frame. The headline sits on a navy gradient,
 * two white fact cards (real facts only: locations + core areas) anchor the lower right.
 */
export async function Hero() {
  const t = await getTranslations('home.hero');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="hero-title" className="frame relative mt-2 bg-navy-deep text-white lg:mt-3">
      {/* photograph: full width on mobile, right-aligned on desktop so the headline never covers the doctor */}
      <div className="absolute inset-x-0 top-0 h-[58%] sm:h-auto sm:inset-y-0 lg:left-[30%]">
        <Photo photo={media.portraitOperatingRoom} locale={locale} priority sizes="(min-width: 1024px) 70vw, 100vw" className="!object-[50%_22%]" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-navy-deep)_42%,rgb(9_61_85/0.55)_58%,rgb(9_61_85/0)_75%)] sm:bg-[linear-gradient(0deg,rgb(9_61_85/0.96)_0%,rgb(9_61_85/0.6)_42%,rgb(9_61_85/0.1)_72%)] lg:bg-[linear-gradient(90deg,var(--color-navy-deep)_30%,rgb(9_61_85/0.72)_46%,rgb(9_61_85/0)_68%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-[linear-gradient(0deg,rgb(9_61_85/0.8),transparent)] lg:block" />

      <div className="relative flex min-h-[max(44rem,calc(100svh-1rem))] flex-col justify-end px-5 pt-32 pb-6 sm:px-8 lg:min-h-[max(46rem,calc(100svh-1.5rem))] lg:px-12 lg:pb-12">
        <div className="grid items-end gap-10 xl:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-[50rem]">
            <p className="glass text-kicker inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-white" data-reveal="fade" data-reveal-start="top 100%">
              <span aria-hidden className="size-1.5 rotate-45 bg-ice" />
              <span className="sm:hidden">{tc('specialty')}</span>
              <span className="hidden sm:inline">{t('badge')}</span>
            </p>
            <h1 id="hero-title" className="text-display mt-6 text-[clamp(2.5rem,1.3rem+3.6vw,4.5rem)] text-white" data-reveal="lines" data-reveal-delay="0.1" data-reveal-start="top 100%">
              <span className="reveal-mask">
                <span>{t('line1')}</span>
              </span>
              <span className="reveal-mask">
                <em className="text-ice">{t('line2')}</em>
              </span>
            </h1>
            <p className="text-lead mt-6 max-w-[34rem] text-white/80" data-reveal="fade" data-reveal-delay="0.35" data-reveal-start="top 100%">
              {t('sub')}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" data-reveal="fade" data-reveal-delay="0.45" data-reveal-start="top 100%">
              <ButtonLink href="/book-appointment" variant="light" arrow>
                {tc('consult')}
              </ButtonLink>
              <PhoneButton variant="glass" label={tn('callAria', { phone: brand.phone })} />
            </div>
          </div>

          {/* fact cards – only facts from the repository */}
          <div className="hidden gap-3 sm:grid sm:grid-cols-2 xl:w-[31rem]" data-reveal="stagger" data-reveal-start="top 100%">
            <div data-reveal-item className="flex flex-col justify-between gap-8 rounded-[var(--radius-card)] border border-white/30 bg-white/15 p-6 text-white backdrop-blur-md backdrop-saturate-150">
              <div className="flex items-start justify-between gap-3">
                <p className="text-kicker text-white/80">{t('cardLocations')}</p>
                <MedicalIcon name="hospital" badge="white" className="size-11" />
              </div>
              <div>
                <p className="font-num text-[3.25rem] leading-none text-white">{String(locations.length).padStart(2, '0')}</p>
                <ul className="mt-4 space-y-1 text-[0.875rem] text-white/90">
                  {locations.map((l) => (
                    <li key={l.id} className="flex items-center gap-2">
                      <MapPin aria-hidden className="size-3.5 text-ice" strokeWidth={1.75} />
                      {l.city[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div data-reveal-item className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/30 bg-white/15 p-6 text-white backdrop-blur-md backdrop-saturate-150">
              <p className="text-kicker text-white/80">{t('cardAreas')}</p>
              <ul className="flex flex-col items-start gap-2">
                {specialtyGroups.map((g, i) => (
                  <li key={g.id}>
                    <Link
                      href={{ pathname: '/treatments', hash: g.id }}
                      className={cn(
                        'group inline-flex min-h-9 items-center gap-2 rounded-full py-1 pr-1 pl-3.5 text-[0.8125rem] font-medium transition-colors',
                        i === 0 ? 'bg-white text-navy' : 'bg-white/15 text-white hover:bg-white/25',
                      )}
                    >
                      {g.title[locale]}
                      <span aria-hidden className="grid size-7 place-items-center rounded-full bg-ice text-navy transition-transform duration-200 group-hover:rotate-90">
                        <Plus className="size-3.5" strokeWidth={1.75} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
