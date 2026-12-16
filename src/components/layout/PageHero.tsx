import type { ComponentProps, ReactNode } from 'react';
import { getLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import type { Photo as PhotoData } from '@/content/media';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { KneeMark } from '@/components/brand/Logo';
import { Link } from '@/i18n/navigation';

type Href = ComponentProps<typeof Link>['href'];

/**
 * Shared subpage hero in the rounded frame: a real photograph on the right fading into navy,
 * or – without a photo – a calm navy panel with the knee mark. Title, lead and breadcrumbs in white.
 */
export async function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
  image,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: { label: string; href?: Href }[];
  children?: ReactNode;
  aside?: ReactNode;
  image?: PhotoData;
}) {
  const locale = (await getLocale()) as Locale;
  return (
    <section aria-labelledby="page-title" className="on-dark frame relative mt-2 bg-navy-deep text-white lg:mt-3">
      {image ? (
        <>
          <div className="absolute inset-x-0 top-0 h-[60%] md:h-auto md:inset-y-0 md:left-[40%]">
            <Photo photo={image} locale={locale} priority sizes="(min-width: 768px) 60vw, 100vw" />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-navy-deep)_45%,rgb(9_61_85/0.6)_65%,rgb(9_61_85/0.25)_100%)] md:bg-[linear-gradient(90deg,var(--color-navy-deep)_40%,rgb(9_61_85/0.6)_58%,rgb(9_61_85/0.05)_85%)]"
          />
        </>
      ) : (
        <>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgb(12_110_126/0.55),transparent_60%)]" />
          <KneeMark tone="ice" strokeWidth={0.6} className="pointer-events-none absolute -right-24 -bottom-32 hidden size-[34rem] opacity-[0.12] md:block" />
        </>
      )}

      <div className="relative flex min-h-[38rem] flex-col justify-end px-5 pt-32 pb-10 md:min-h-[30rem] sm:px-8 lg:min-h-[38rem] lg:px-12 lg:pt-40 lg:pb-14">
        <div data-reveal="fade" data-reveal-start="top 100%">
          <Breadcrumbs items={crumbs} tone="light" />
        </div>
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h1 id="page-title" className="text-h1 mt-5 text-white" data-reveal="lines" data-reveal-delay="0.1" data-reveal-start="top 100%">
              <span className="reveal-mask">
                <span>{title}</span>
              </span>
            </h1>
            {lead && (
              <p className="text-lead mt-6 max-w-2xl text-white/80" data-reveal="fade" data-reveal-delay="0.3" data-reveal-start="top 100%">
                {lead}
              </p>
            )}
            {children}
          </div>
          {aside && <div className="glass relative self-end rounded-[var(--radius-card)] p-5 text-[0.875rem] text-white lg:col-span-4 lg:col-start-9">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
