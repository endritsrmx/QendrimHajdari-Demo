import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Photo } from '@/components/ui/Photo';
import { Annotation } from '@/components/ui/Annotation';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { media } from '@/content/media';

/** Practice & precision: a calm editorial gallery of the doctor's real photographs. */
export async function Insights() {
  const t = await getTranslations('home.insights');
  const ta = await getTranslations('about');
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="insights-title" className="section-y bg-mist">
      <div className="container-x">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-4 lg:col-span-7">
            <Eyebrow>{t('kicker')}</Eyebrow>
            <h2 id="insights-title" className="text-h1 mt-5 max-w-[17ch]" data-reveal="text">
              {t('title')}
            </h2>
          </div>
          <p className="col-span-4 text-charcoal lg:col-span-4 lg:col-start-9" data-reveal="fade">
            {t('lead')}
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <figure className="flex flex-col lg:col-span-7" data-reveal="image">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-tint lg:aspect-auto lg:flex-1">
              <div className="absolute inset-0" data-reveal-zoom>
                <Photo photo={media.orTeamKneeReplacement} locale={locale} sizes="(min-width: 1024px) 56vw, 92vw" />
              </div>
            </div>
            <figcaption className="mt-4">
              <Annotation>{ta('captionTheatre')}</Annotation>
            </figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            <figure data-reveal="image">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-tint lg:aspect-[5/4]">
                <div className="absolute inset-0" data-reveal-zoom>
                  <Photo photo={media.workshopKnee} locale={locale} sizes="(min-width: 1024px) 38vw, 46vw" />
                </div>
              </div>
              <figcaption className="mt-4">
                <Annotation>{ta('captionTraining')}</Annotation>
              </figcaption>
            </figure>
            <figure data-reveal="image">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-tint lg:aspect-[5/4]">
                <div className="absolute inset-0" data-reveal-zoom>
                  <Photo photo={media.orTeamScrubs} locale={locale} sizes="(min-width: 1024px) 38vw, 46vw" />
                </div>
              </div>
              <figcaption className="mt-4">
                <Annotation>{ta('captionTeam')}</Annotation>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
