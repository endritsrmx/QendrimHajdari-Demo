import { getTranslations } from 'next-intl/server';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Wave } from '@/components/ui/Wave';

const STEPS = ['1', '2', '3', '4'] as const;

/** Treatment philosophy as a patient path: diagnosis → plan → treatment → guided rehabilitation. */
export async function Journey() {
  const t = await getTranslations('home.journey');
  return (
    <section aria-labelledby="journey-title" className="relative bg-tint">
      <Wave className="text-navy" />
      <div className="on-dark bg-navy pt-12 pb-[var(--section-y)] text-ice lg:pt-16">
        <div className="container-x">
          <div className="grid-12 items-end gap-y-6">
            <div className="col-span-4 lg:col-span-7">
              <Eyebrow tone="light">{t('kicker')}</Eyebrow>
              <h2 id="journey-title" className="text-h1 mt-5 max-w-[15ch]" data-reveal="text">
                {t('title')}
              </h2>
            </div>
            <p className="col-span-4 text-[0.9375rem] lg:col-span-4 lg:col-start-9" data-reveal="fade">
              {t('note')}
            </p>
          </div>

          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8" data-reveal="stagger">
            <span aria-hidden className="absolute top-[1.4rem] right-0 left-0 hidden h-px bg-navy-line lg:block" />
            {STEPS.map((n) => (
              <li key={n} data-reveal-item className="relative">
                <span className="font-num relative z-10 inline-flex size-11 items-center justify-center rounded-full bg-navy text-[0.875rem] text-white shadow-[inset_0_0_0_1px_var(--color-ice)]">
                  {n.padStart(2, '0')}
                </span>
                <h3 className="text-h3 mt-6">{t(`steps.${n}.title`)}</h3>
                <p className="mt-3 max-w-[22rem] text-[0.9375rem] leading-relaxed">{t(`steps.${n}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Wave flip className="bg-mist text-navy" />
    </section>
  );
}
