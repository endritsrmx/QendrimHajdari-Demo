import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Arrow } from '@/components/ui/Arrow';
import { Illustration } from '@/components/ui/Illustration';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { specialtyGroups } from '@/content/specialties';
import { treatments } from '@/content/treatments';
import { isRenderable } from '@/lib/content';
import { SpecialtyTabs } from './SpecialtyTabs';

/** Interactive specialties by joint – the heart of the home page. */
export async function SpecialtiesShowcase() {
  const t = await getTranslations('home.specialties');
  const tc = await getTranslations('common');
  const locale = (await getLocale()) as Locale;

  const groups = specialtyGroups
    .map((g) => ({ ...g, items: g.treatments.map((id) => treatments.find((tr) => tr.id === id)!).filter((tr) => tr && isRenderable(tr.status)) }))
    .filter((g) => g.items.length > 0);

  const tabs = groups.map((g) => ({
    id: g.id,
    label: g.title[locale],
    count: t('topicsCount', { count: g.items.length }),
  }));

  const panels = groups.map((g) => (
    <div key={g.id} className="grid overflow-hidden rounded-[var(--radius-media)] bg-white shadow-[inset_0_0_0_1px_var(--color-line)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative aspect-[4/3] border-b border-line md:aspect-auto md:min-h-[30rem] md:border-r md:border-b-0">
        <Illustration id={g.illustration} label={g.title[locale]} caption={tc('illustration')} tone="white" className="absolute inset-0" />
      </div>
      <div className="flex flex-col p-7 sm:p-9 lg:p-11">
        <h3 className="text-h2">{g.title[locale]}</h3>
        <p className="mt-4 max-w-md text-charcoal">{g.text[locale]}</p>
        <ul className="mt-8 border-t border-line">
          {g.items.map((tr) => (
            <li key={tr.id} className="border-b border-line">
              <Link
                href={{ pathname: '/treatments/[slug]', params: { slug: tr.slug[locale] } }}
                className="group flex items-start justify-between gap-6 py-5"
              >
                <span>
                  <span className="block font-serif text-[1.3125rem] leading-snug text-navy transition-colors group-hover:text-teal">
                    {tr.title[locale]}
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-charcoal">{tr.cardText[locale]}</span>
                  <StatusBadge status={tr.status} className="mt-2" />
                </span>
                <span className="mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-teal shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors group-hover:bg-teal group-hover:text-white">
                  <Arrow className="w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <ButtonLink href="/book-appointment">{tc('consult')}</ButtonLink>
        </div>
      </div>
    </div>
  ));

  return (
    <section aria-labelledby="specialties-title" className="section-y relative bg-tint">
      <div className="container-x">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-4 lg:col-span-7">
            <Eyebrow>{t('kicker')}</Eyebrow>
            <h2 id="specialties-title" className="text-h1 mt-5 max-w-[16ch]" data-reveal="text">
              {t('title')}
            </h2>
          </div>
          <div className="col-span-4 lg:col-span-4 lg:col-start-9" data-reveal="fade">
            <p className="text-charcoal">{t('lead')}</p>
            <ButtonLink href="/treatments" variant="text" arrow className="mt-3">
              {t('all')}
            </ButtonLink>
          </div>
        </div>
        <div className="mt-12 lg:mt-16" data-reveal="fade">
          {groups.length > 0 ? <SpecialtyTabs tabs={tabs} panels={panels} label={t('tabsLabel')} /> : <p className="text-charcoal">{tc('contentInReview')}</p>}
        </div>
      </div>
    </section>
  );
}
