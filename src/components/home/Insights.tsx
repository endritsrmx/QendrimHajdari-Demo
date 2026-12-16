import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import type { Photo as PhotoData } from '@/content/media';
import { Photo } from '@/components/ui/Photo';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { media } from '@/content/media';
import { cn } from '@/lib/cn';

function Tile({ photo, caption, locale, sizes, className }: { photo: PhotoData; caption: string; locale: Locale; sizes: string; className?: string }) {
  return (
    <figure className={cn('relative min-h-[20rem] overflow-hidden rounded-[var(--radius-card)] bg-tint', className)} data-reveal="image">
      <div className="absolute inset-0" data-reveal-zoom>
        <Photo photo={photo} locale={locale} sizes={sizes} />
      </div>
      <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-navy-deep/60 px-4 py-2 text-[0.8125rem] font-medium text-white backdrop-blur-md">{caption}</figcaption>
    </figure>
  );
}

/** Practice & precision: a photo bento of the doctor's real photographs with frosted captions. */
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

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:h-[44rem] lg:grid-cols-12 lg:grid-rows-2">
          <Tile photo={media.orTeamKneeReplacement} caption={ta('captionTheatre')} locale={locale} sizes="(min-width: 1024px) 42vw, 92vw" className="sm:col-span-2 sm:min-h-[28rem] lg:col-span-5 lg:row-span-2" />
          <Tile photo={media.workshopKnee} caption={ta('captionTraining')} locale={locale} sizes="(min-width: 1024px) 30vw, 46vw" className="lg:col-span-4 lg:row-span-2" />
          <Tile photo={media.orTeamScrubs} caption={ta('captionTeam')} locale={locale} sizes="(min-width: 1024px) 25vw, 46vw" className="lg:col-span-3" />
          <Tile photo={media.surgeryInProgress} caption={media.surgeryInProgress.alt[locale]} locale={locale} sizes="(min-width: 1024px) 25vw, 92vw" className="sm:col-span-2 lg:col-span-3" />
        </div>
      </div>
    </section>
  );
}
