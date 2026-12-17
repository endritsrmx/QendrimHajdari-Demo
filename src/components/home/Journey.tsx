import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Arrow } from '@/components/ui/Arrow';
import { MedicalIcon } from '@/components/icons/MedicalIcon';
import type { MedicalIconName } from '@/components/icons/medical-paths';
import { media } from '@/content/media';

const STEPS = ['1', '2', '3', '4'] as const;
const STEP_ICON: Record<(typeof STEPS)[number], MedicalIconName> = { '1': 'stethoscope', '2': 'record', '3': 'scalpel', '4': 'heart-pulse' };

/** «Nga diagnoza te rikthimi aktiv» – photo panel + gradient panel with four step cards and a navy call to action. */
export async function Journey() {
  const t = await getTranslations('home.journey');
  const tc = await getTranslations('common');
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="journey-title" className="bg-white px-2 pb-2 lg:px-3 lg:pb-3">
      <div className="grid gap-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-3">
        <div className="relative min-h-[26rem] overflow-hidden rounded-[1.5rem] bg-tint lg:min-h-full lg:rounded-[var(--radius-frame)]" data-reveal="image">
          <div className="absolute inset-0" data-reveal-zoom>
            <Photo photo={media.orScrubsPortrait} locale={locale} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-tint p-6 sm:p-10 lg:rounded-[var(--radius-frame)] lg:p-14">
          <Eyebrow>{t('stepsCount')}</Eyebrow>
          <h2 id="journey-title" className="text-h1 mt-5 max-w-[15ch]" data-reveal="text">
            {t.rich('title', { em: (c) => <em className="text-teal">{c}</em> })}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[0.9375rem] text-charcoal" data-reveal="fade">
            {t('note')}
          </p>

          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14" data-reveal="stagger">
            {STEPS.map((n) => (
              <li key={n} data-reveal-item className="flex min-h-[15rem] flex-col justify-between gap-8 rounded-[var(--radius-card)] bg-white p-6 shadow-[0_1px_0_rgb(12_77_106/0.04)]">
                <div className="flex items-start justify-between">
                  <p className="font-num text-[1.5rem] leading-none font-medium text-teal">{t('stepLabel', { n })}</p>
                  <MedicalIcon name={STEP_ICON[n]} badge="tint" className="size-14" />
                </div>
                <div>
                  <h3 className="text-[1.125rem] font-medium tracking-[-0.02em]">{t(`steps.${n}.title`)}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-charcoal">{t(`steps.${n}.text`)}</p>
                </div>
              </li>
            ))}
            <li data-reveal-item className="sm:col-span-2">
              <Link
                href="/book-appointment"
                className="group flex min-h-[8rem] items-center justify-between gap-6 rounded-[var(--radius-card)] bg-navy p-6 text-white transition-colors hover:bg-navy-deep sm:px-8"
              >
                <span>
                  <span className="block text-[0.9375rem] text-ice">{t('ctaKicker')}</span>
                  <span className="mt-1 block text-[1.5rem] font-medium tracking-[-0.03em] sm:text-[1.75rem]">{tc('consult')}</span>
                </span>
                <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-navy">
                  <Arrow className="w-5" />
                </span>
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
