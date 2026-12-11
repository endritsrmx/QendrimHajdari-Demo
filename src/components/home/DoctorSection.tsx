import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Photo } from '@/components/ui/Photo';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { media } from '@/content/media';
import { pillars } from '@/content/home';
import { locations } from '@/config/locations';
import { treatments } from '@/content/treatments';
import { filterRenderable } from '@/lib/content';

/** «Dr. Qëndrim Hajdari» – editorial portrait, introduction and facts taken from the repository only. */
export async function DoctorSection() {
  const t = await getTranslations('home.doctor');
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="doctor-title" className="section-y relative bg-mist">
      <div className="container-x grid-12 gap-y-14">
        <div className="col-span-4 lg:col-span-5" data-reveal="image">
          <div className="arch relative aspect-[3/4] w-full max-w-[28rem] overflow-hidden bg-tint">
            <div className="absolute inset-0" data-reveal-zoom>
              <Photo photo={media.portraitWhiteCoat} locale={locale} sizes="(min-width: 1024px) 34vw, 92vw" />
            </div>
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <Eyebrow>{t('kicker')}</Eyebrow>
          <h2 id="doctor-title" className="text-h1 mt-5" data-reveal="text">
            {t('title')}
          </h2>
          <p className="text-lead mt-6 font-serif text-[1.375rem] leading-snug text-navy italic lg:text-[1.625rem]" data-reveal="fade">
            {t('lead')}
          </p>
          <p className="mt-6 max-w-[36rem] text-charcoal" data-reveal="fade">
            {t('text')}
          </p>

          <div className="mt-10">
            <p className="text-label text-charcoal">{t('pillarsLabel')}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {pillars.map((p) => (
                <li key={p.title.en} className="rounded-full bg-tint px-4 py-2 text-[0.875rem] font-medium text-navy">
                  {p.title[locale]}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <ButtonLink href="/about" variant="secondary" arrow>
              {t('more')}
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* authority tiles – only facts that exist in the repository */}
      <div className="container-x mt-16 lg:mt-24">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          <li data-reveal-item className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-navy p-7 text-ice lg:p-8">
            <span className="font-num text-[2.5rem] leading-none lg:text-[3.25rem] text-white">{String(locations.length).padStart(2, '0')}</span>
            <span>
              <span className="block font-serif text-[1.375rem] text-white">{t('factLocations')}</span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed">{t('factLocationsText')}</span>
            </span>
          </li>
          <li data-reveal-item className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-tint p-6 lg:p-8">
            <span className="font-num text-[2.5rem] leading-none lg:text-[3.25rem] text-teal">{String(filterRenderable(treatments).length).padStart(2, '0')}</span>
            <span>
              <span className="block font-serif text-[1.375rem] text-navy">{t('factAreas')}</span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed text-charcoal">{t('factAreasText')}</span>
            </span>
          </li>
          {pillars.slice(1).map((p) => (
            <li key={p.title.en} data-reveal-item className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-line)] lg:p-8">
              <span aria-hidden className="block h-px w-10 bg-teal" />
              <span>
                <span className="block font-serif text-[1.375rem] text-navy">{p.title[locale]}</span>
                <span className="mt-2 block text-[0.9375rem] leading-relaxed text-charcoal">{p.text[locale]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
