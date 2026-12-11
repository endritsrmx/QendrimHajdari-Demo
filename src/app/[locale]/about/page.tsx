import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbSchema, physicianSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { Photo } from '@/components/ui/Photo';
import { Annotation } from '@/components/ui/Annotation';
import { media } from '@/content/media';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { DoctorBio } from '@/components/home/DoctorBio';
import { Philosophy } from '@/components/home/Philosophy';
import { LocationsSection } from '@/components/home/LocationsSection';
import { doctor } from '@/content/doctor';
import { pillars } from '@/content/home';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Arcs } from '@/components/ui/Wave';
import { ButtonLink, PhoneButton } from '@/components/ui/Button';
import { KneeMark, Specialty } from '@/components/brand/Logo';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, title: t('about.title'), description: t('about.description'), pathname: '/about', siteName: t('siteName') });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const tn = await getTranslations('nav');
  const tc = await getTranslations('common');
  const td = await getTranslations('home.doctor');
  const loc = locale as 'sq' | 'en';

  const listSections: { title: string; items: string[] | null }[] = [
    { title: t('educationTitle'), items: doctor.education?.map((e) => `${e.title} – ${e.institution} (${e.year})`) ?? null },
    { title: t('qualificationsTitle'), items: doctor.qualifications },
    { title: t('trainingTitle'), items: doctor.furtherTraining },
    { title: t('membershipsTitle'), items: doctor.memberships },
  ];

  return (
    <>
      <JsonLd
        data={[
          physicianSchema(locale, absoluteUrl(locale, '/about')),
          breadcrumbSchema([
            { name: tn('home'), url: absoluteUrl(locale, '/') },
            { name: tn('about'), url: absoluteUrl(locale, '/about') },
          ]),
        ]}
      />

      {/* 1 · Editorial hero with arch portrait */}
      <section aria-labelledby="page-title" className="relative overflow-hidden bg-white pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[38%] bg-tint lg:block" />
        <Arcs className="pointer-events-none absolute -right-40 -bottom-40 hidden size-[42rem] text-ice lg:block" />
        <div className="container-x relative">
          <div data-reveal="fade" data-reveal-start="top 100%">
            <Breadcrumbs items={[{ label: tn('about') }]} />
          </div>
          <div className="grid-12 mt-12 items-center gap-y-14 lg:mt-16">
            <div className="col-span-4 lg:col-span-6">
              <Eyebrow>{t('eyebrow')}</Eyebrow>
              <h1 id="page-title" className="text-display mt-6" data-reveal="lines" data-reveal-delay="0.1" data-reveal-start="top 100%">
                <span className="reveal-mask"><span>Dr. Qëndrim</span></span>
                <span className="reveal-mask"><span>Hajdari</span></span>
              </h1>
              <Specialty className="mt-6" label={tc('specialty')} />
              <p className="text-lead mt-8 max-w-lg text-charcoal" data-reveal="fade" data-reveal-delay="0.4" data-reveal-start="top 100%">
                {t('lead')}
              </p>
              <div className="mt-10 flex flex-wrap gap-3" data-reveal="fade" data-reveal-delay="0.5" data-reveal-start="top 100%">
                <ButtonLink href="/book-appointment" arrow>{tc('consult')}</ButtonLink>
                <PhoneButton />
              </div>
            </div>
            <div className="relative col-span-4 lg:col-span-5 lg:col-start-8">
              <div aria-hidden className="arch absolute inset-0 mx-auto max-w-[30rem] translate-x-5 -translate-y-5 border border-teal/40" />
              <div className="arch relative mx-auto aspect-[3/4] max-w-[30rem] overflow-hidden bg-tint" data-reveal="image" data-reveal-delay="0.2" data-reveal-start="top 100%">
                <div className="relative h-full w-full" data-reveal-zoom>
                  <Photo photo={media.portraitWhiteCoat} locale={locale} priority sizes="(min-width: 1024px) 40vw, 92vw" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Personal introduction */}
      <section aria-labelledby="intro-title" className="section-y bg-mist">
        <div className="container-x grid-12 gap-y-10">
          <div className="col-span-4 lg:col-span-5">
            <KneeMark className="size-12" />
            <h2 id="intro-title" className="text-h1 mt-6" data-reveal="text">{t('introTitle')}</h2>
          </div>
          <div className="col-span-4 lg:col-span-6 lg:col-start-7" data-reveal="fade">
            <p className="font-serif text-[1.375rem] leading-snug text-navy italic lg:text-[1.625rem]">{td('lead')}</p>
            <p className="mt-6 text-charcoal">{td('text')}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {pillars.map((p) => (
                <li key={p.title.en} className="rounded-full bg-tint px-4 py-2 text-[0.875rem] font-medium text-navy">
                  {p.title[loc]}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-6 text-[0.9375rem]">
              <DoctorBio />
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Medical career – vertical timeline (shown once verified entries exist; until then the
             qualification blocks below already state that details follow after verification) */}
      {doctor.careerVerified && (
      <section aria-labelledby="career-title" className="section-y bg-mist">
        <div className="container-x grid-12 gap-y-10">
          <div className="col-span-4 lg:col-span-4">
            <h2 id="career-title" className="text-h2" data-reveal="text">{t('careerTitle')}</h2>
          </div>
          <ol className="relative col-span-4 lg:col-span-7 lg:col-start-6" data-scrub-trigger data-reveal="stagger">
            <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line">
              <div className="h-full w-full origin-top bg-navy" data-scrub-line="y" />
            </div>
            {doctor.career.map((c, i) => (
              <li key={i} data-reveal-item className="relative pb-12 pl-12 last:pb-0">
                <span aria-hidden className="absolute top-1.5 left-0 flex size-[15px] items-center justify-center rounded-full border border-navy bg-mist">
                  <span className="size-[5px] rounded-full bg-teal" />
                </span>
                <p className="text-[0.8125rem] text-charcoal tabular-nums">{c.year}</p>
                <h3 className="text-h3 mt-2 break-words">{c.title}</h3>
                <p className="mt-2 text-charcoal">{c.institution}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      )}

      {/* Clinical practice – editorial photo sequence */}
      <section aria-labelledby="gallery-title" className="section-y bg-tint">
        <div className="container-x">
          <h2 id="gallery-title" className="text-h2 max-w-[18ch]" data-reveal="text">
            {t('galleryTitle')}
          </h2>
          <div className="grid-12 mt-14 gap-y-12 lg:mt-20">
            {[
              { photo: media.orScrubsPortrait, caption: t('captionTheatre'), cls: 'col-span-4 lg:col-span-5', ratio: 'aspect-[3/4]' },
              { photo: media.orTeamScrubs, caption: t('captionTeam'), cls: 'col-span-4 lg:col-span-4 lg:mt-32', ratio: 'aspect-[3/4]' },
              { photo: media.workshopKnee, caption: t('captionTraining'), cls: 'col-span-4 lg:col-span-3 lg:self-end', ratio: 'aspect-[11/12]' },
            ].map(({ photo, caption, cls, ratio }) => (
              <figure key={photo.src} className={cls}>
                <div className={`relative overflow-hidden rounded-[var(--radius-media)] ${ratio}`} data-reveal="image">
                  <div className="relative h-full w-full bg-tint" data-reveal-zoom>
                    <Photo photo={photo} locale={locale} sizes="(min-width: 1024px) 34vw, 92vw" />
                  </div>
                </div>
                <figcaption className="mt-4">
                  <Annotation>{caption}</Annotation>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4–7 · Education, qualifications, further training, memberships */}
      <section aria-label={`${t('educationTitle')}, ${t('qualificationsTitle')}`} className="section-y bg-white">
        <div className="container-x grid gap-3 md:grid-cols-2">
          {listSections.map((s) => (
            <div key={s.title} data-reveal="fade" className="rounded-[var(--radius-card)] bg-mist p-7 lg:p-9">
              <span aria-hidden className="block h-px w-10 bg-teal" />
              <h2 className="text-h3 mt-6">{s.title}</h2>
              {s.items && s.items.length > 0 ? (
                <ul className="mt-5 space-y-2 text-charcoal">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-charcoal">{t('pendingVerification')}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8 · Philosophy */}
      <Philosophy />
      {/* 9 · Locations */}
      <LocationsSection />
      {/* 10 · Booking CTA */}
    </>
  );
}
