import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { Arrow } from '@/components/ui/Arrow';
import { ButtonLink, PhoneButton, telHref } from '@/components/ui/Button';
import { specialtyGroups } from '@/content/specialties';
import { brand } from '@/config/brand';

import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { GroupIcon } from '@/components/ui/GroupIcon';
import { KneeMark } from '@/components/brand/Logo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Illustration } from '@/components/ui/Illustration';
import { Photo } from '@/components/ui/Photo';
import { media } from '@/content/media';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Accordion } from '@/components/ui/Accordion';
import { MedicalNotice } from '@/components/ui/MedicalNotice';
import { treatments, getTreatmentBySlug, getTreatmentById } from '@/content/treatments';
import { filterRenderable, isPublicStatus, isRenderable } from '@/lib/content';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => treatments.map((t) => ({ locale, slug: t.slug[locale] })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tr = getTreatmentBySlug(locale, decodeURIComponent(slug));
  if (!tr) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({
    locale,
    title: `${tr.title[locale]} | ${t('treatmentSuffix')}`,
    description: tr.seoDescription[locale],
    hrefFor: (l) => ({ pathname: '/treatments/[slug]', params: { slug: tr.slug[l] } }),
    noindex: !isPublicStatus(tr.status),
    siteName: t('siteName'),
  });
}

const SECTION_KEYS = ['intro', 'anatomy', 'symptoms', 'diagnostics', 'conservative', 'operative', 'aftercare', 'risks', 'faq'] as const;

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((it, i) => (
        <li key={i} className="flex gap-5 text-charcoal">
          <span aria-hidden className="mt-[0.8em] h-px w-5 shrink-0 bg-teal" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function Block({ id, title, children, note }: { id: string; title: string; children: React.ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-16" data-reveal="fade">
      <h2 id={`${id}-title`} className="text-h3">{title}</h2>
      <div className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-charcoal">{children}</div>
      {note && <p className="mt-6 border-l border-teal pl-4 text-[0.875rem] text-charcoal">{note}</p>}
    </section>
  );
}

export default async function TreatmentPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tr = getTreatmentBySlug(locale, decodeURIComponent(slug));
  if (!tr) notFound();

  const t = await getTranslations('treatments');
  const tn = await getTranslations('nav');
  const tc = await getTranslations('common');
  const renderable = isRenderable(tr.status);
  const faqs = filterRenderable(tr.faq);
  const related = tr.related.map(getTreatmentById).filter((x): x is NonNullable<typeof x> => !!x && isRenderable(x.status));
  const group = specialtyGroups.find((g) => (g.treatments as string[]).includes(tr.id));
  const url = absoluteUrl(locale, { pathname: '/treatments/[slug]', params: { slug: tr.slug[locale] } });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: tn('home'), url: absoluteUrl(locale, '/') },
            { name: tn('treatments'), url: absoluteUrl(locale, '/treatments') },
            { name: tr.title[locale], url },
          ]),
          // FAQPage markup only for medically approved FAQ content
          ...(tr.faq.some((f) => isPublicStatus(f.status))
            ? [faqSchema(tr.faq.filter((f) => isPublicStatus(f.status)).map((f) => ({ question: f.question[locale], answer: f.answer[locale] })))]
            : []),
        ]}
      />

      {/* 1 · Treatment hero – navy frame, white media card */}
      <section aria-labelledby="page-title" className="on-dark frame relative mt-2 bg-navy-deep text-white lg:mt-3">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(110%_90%_at_100%_0%,rgb(12_110_126/0.55),transparent_60%)]" />
        <KneeMark tone="ice" strokeWidth={0.6} className="pointer-events-none absolute -bottom-40 -left-32 hidden size-[30rem] opacity-[0.08] lg:block" />
        <div className="relative grid gap-10 px-5 pt-32 pb-6 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12 lg:pt-40 lg:pb-12">
          <div className="lg:col-span-7 lg:pb-4">
            <div data-reveal="fade" data-reveal-start="top 100%">
              <Breadcrumbs tone="light" items={[{ label: tn('treatments'), href: '/treatments' }, { label: tr.title[locale] }]} />
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2" data-reveal="fade" data-reveal-start="top 100%">
              {group && (
                <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 text-kicker text-white">
                  <span className="grid size-8 place-items-center rounded-full bg-white">
                    <GroupIcon id={group.id} className="size-5" />
                  </span>
                  {group.title[locale]}
                </span>
              )}
              <StatusBadge status={tr.status} className="text-ice" />
            </div>
            <h1 id="page-title" className="text-h1 mt-6 hyphens-auto break-words text-white" lang={locale} data-reveal="lines" data-reveal-delay="0.1" data-reveal-start="top 100%">
              <span className="reveal-mask"><span>{tr.title[locale]}</span></span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-white/80" data-reveal="fade" data-reveal-delay="0.35" data-reveal-start="top 100%">
              {tr.heroLead[locale]}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row" data-reveal="fade" data-reveal-delay="0.5" data-reveal-start="top 100%">
              <ButtonLink href="/book-appointment" variant="light" arrow>{tc('consult')}</ButtonLink>
              <PhoneButton variant="glass" label={tn('callAria', { phone: brand.phone })} />
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-white lg:col-span-4 lg:col-start-9" data-reveal="image" data-reveal-delay="0.2" data-reveal-start="top 100%">
            {tr.heroPhoto ? (
              <div className="relative h-full w-full bg-tint" data-reveal-zoom>
                <Photo photo={media[tr.heroPhoto]} locale={locale} priority sizes="(min-width: 1024px) 30vw, 92vw" />
              </div>
            ) : (
              <Illustration id={tr.illustration} label={tr.title[locale]} caption={tc('illustration')} tone="white" />
            )}
          </div>
        </div>
      </section>

      <div className="bg-mist">
        <div className="container-x grid-12 section-y gap-y-12">
          {/* sticky table of contents */}
          <nav aria-label={t('onThisPage')} className="col-span-4 hidden lg:col-span-3 lg:block">
            <div className="sticky top-32">
              <p className="text-label text-charcoal">{t('onThisPage')}</p>
              <ol className="mt-6 space-y-1 border-l border-line">
                {SECTION_KEYS.filter((k) => k !== 'faq' || faqs.length > 0).map((k) => (
                  <li key={k}>
                    <a href={`#${k}`} className="-ml-px block border-l border-transparent py-1.5 pl-5 text-[0.875rem] text-charcoal transition-colors hover:border-teal hover:text-teal">
                      {t(`sections.${k}`)}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="on-dark mt-10 rounded-[var(--radius-card)] bg-navy p-6 text-ice">
                <p className="text-[1.25rem] leading-snug font-medium tracking-[-0.03em] text-white">{tc('consult')}</p>
                <a href={telHref()} className="font-num mt-4 flex items-center gap-2 text-[0.9375rem] text-white hover:text-ice">
                  <Phone aria-hidden className="size-4" strokeWidth={1.75} />
                  {brand.phone}
                </a>
                <ButtonLink href="/book-appointment" variant="light" arrow className="mt-5 w-full pl-4 text-[0.875rem]">
                  {tn('book')}
                </ButtonLink>
              </div>
            </div>
          </nav>

          <div className="col-span-4 lg:col-span-8 lg:col-start-5">
            {!renderable ? (
              <p className="text-charcoal">{tc('contentInReview')}</p>
            ) : (
              <>
                <Block id="intro" title={t('sections.intro')}><p>{tr.intro[locale]}</p></Block>
                <Block id="anatomy" title={t('sections.anatomy')}><p>{tr.anatomy[locale]}</p></Block>
                <Block id="symptoms" title={t('sections.symptoms')}><List items={tr.symptoms[locale]} /></Block>
                <Block id="diagnostics" title={t('sections.diagnostics')}><List items={tr.diagnostics[locale]} /></Block>
                <Block id="conservative" title={t('sections.conservative')}><List items={tr.conservative[locale]} /></Block>
                <Block id="operative" title={t('sections.operative')} note={t('operativeNote')}>
                  <List items={tr.operative[locale]} />
                </Block>
                <Block id="aftercare" title={t('sections.aftercare')} note={t('aftercareNote')}><p>{tr.aftercare[locale]}</p></Block>
                <Block id="risks" title={t('sections.risks')}><List items={tr.risks[locale]} /></Block>
                {faqs.length > 0 && (
                  <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 border-t border-line py-12 lg:py-16">
                    <h2 id="faq-title" className="text-h3">{t('sections.faq')}</h2>
                    <Accordion
                      className="mt-8"
                      items={faqs.map((f) => ({ id: f.id, title: f.question[locale], content: <p>{f.answer[locale]}</p> }))}
                    />
                  </section>
                )}
              </>
            )}
            <MedicalNotice className="mt-10" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-y bg-mist">
          <div className="container-x">
            <h2 id="related-title" className="text-h2" data-reveal="text">{t('sections.related')}</h2>
            <ul className="mt-12 border-t border-line" data-reveal="stagger">
              {related.map((r) => (
                <li key={r.id} data-reveal-item className="border-b border-line">
                  <Link
                    href={{ pathname: '/treatments/[slug]', params: { slug: r.slug[locale] } }}
                    className="group flex items-center justify-between gap-6 py-7 lg:px-4"
                  >
                    <span className="text-h3 transition-colors group-hover:text-teal">{r.title[locale]}</span>
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-teal shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors group-hover:bg-teal group-hover:text-white">
                      <Arrow className="w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
