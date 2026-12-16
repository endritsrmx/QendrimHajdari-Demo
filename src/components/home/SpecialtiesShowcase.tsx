import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Arrow } from '@/components/ui/Arrow';
import { GroupIcon } from '@/components/ui/GroupIcon';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { specialtyGroups } from '@/content/specialties';
import { treatments } from '@/content/treatments';
import { isRenderable } from '@/lib/content';

/** Specialties by joint: a split header, then four bracketed departments that link to every detail page. */
export async function SpecialtiesShowcase() {
  const t = await getTranslations('home.specialties');
  const tc = await getTranslations('common');
  const locale = (await getLocale()) as Locale;

  const groups = specialtyGroups
    .map((g) => ({ ...g, items: g.treatments.map((id) => treatments.find((tr) => tr.id === id)!).filter((tr) => tr && isRenderable(tr.status)) }))
    .filter((g) => g.items.length > 0);

  return (
    <section aria-labelledby="specialties-title" className="section-y relative bg-white">
      <div className="container-x">
        <div className="grid-12 gap-y-8 lg:items-end">
          <div className="col-span-4 lg:col-span-6">
            <Eyebrow>{t('kicker')}</Eyebrow>
            <h2 id="specialties-title" className="text-h1 mt-5 max-w-[14ch]" data-reveal="text">
              {t.rich('title', { em: (c) => <em className="text-teal">{c}</em> })}
            </h2>
          </div>
          <div className="col-span-4 lg:col-span-5 lg:col-start-8 lg:border-l lg:border-line lg:pl-10" data-reveal="fade">
            <p className="text-lead text-charcoal">{t('lead')}</p>
            <Link href="/treatments" className="group mt-5 inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-medium text-navy">
              <span className="link-underline">{t('all')}</span>
              <span aria-hidden className="flex gap-1">
                <span className="size-1.5 rounded-full bg-teal transition-transform group-hover:translate-x-1" />
                <span className="size-1.5 rounded-full bg-teal transition-transform delay-75 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>

        {groups.length === 0 ? (
          <p className="mt-12 text-charcoal">{tc('contentInReview')}</p>
        ) : (
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" data-reveal="stagger">
            {groups.map((g) => (
              <li key={g.id} data-reveal-item className="relative flex flex-col rounded-[var(--radius-card)] bg-mist p-6 lg:p-7">
                {/* corner bracket */}
                <span aria-hidden className="absolute top-5 left-5 size-3.5 border-t border-l border-teal" />
                <div className="flex items-start justify-between gap-4 pt-6">
                  <h3 className="text-[1.375rem] font-medium tracking-[-0.03em]">{g.title[locale]}</h3>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
                    <GroupIcon id={g.id} />
                  </span>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal">{g.text[locale]}</p>
                <ul className="mt-auto space-y-1.5 pt-8">
                  {g.items.map((tr) => (
                    <li key={tr.id}>
                      <Link
                        href={{ pathname: '/treatments/[slug]', params: { slug: tr.slug[locale] } }}
                        className="group flex min-h-12 items-center justify-between gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-[0.875rem] font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                      >
                        <span className="flex flex-col">
                          {tr.title[locale]}
                          <StatusBadge status={tr.status} className="mt-0.5" />
                        </span>
                        <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-tint text-teal transition-colors group-hover:bg-white/15 group-hover:text-white">
                          <Arrow className="w-4" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/book-appointment">{tc('consult')}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
