import { getLocale, getTranslations } from 'next-intl/server';
import { MapPin } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { Arrow } from '@/components/ui/Arrow';
import { ButtonLink, PhoneButton } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { media } from '@/content/media';
import { pillars } from '@/content/home';
import { locations } from '@/config/locations';
import { treatments } from '@/content/treatments';
import { brand } from '@/config/brand';
import { filterRenderable } from '@/lib/content';
import { MedicalIcon } from '@/components/icons/MedicalIcon';
import type { MedicalIconName } from '@/components/icons/medical-paths';

/** Orthopaedics · Trauma surgery · Sports medicine – in the order of content/home.ts pillars */
const PILLAR_ICON: MedicalIconName[] = ['joint', 'bandage', 'foot'];

/** «Rreth mjekut» – a large two-tone statement, then a bento of real facts around the portrait. */
export async function DoctorSection() {
  const t = await getTranslations('home.doctor');
  const tc = await getTranslations('common');
  const locale = (await getLocale()) as Locale;
  const areas = filterRenderable(treatments).length;

  return (
    <section aria-labelledby="doctor-title" className="section-y bg-mist">
      <div className="container-x">
        <div className="grid-12 gap-y-6">
          <div className="col-span-4 pt-3 lg:col-span-3">
            <Eyebrow>{t('kicker')}</Eyebrow>
          </div>
          <h2 id="doctor-title" className="col-span-4 text-[clamp(1.625rem,1.1rem+2.1vw,3rem)] leading-[1.15] font-medium tracking-[-0.035em] lg:col-span-9" data-reveal="text">
            {t('statementA')} <span className="text-navy/40">{t('statementB')}</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:mt-20 lg:grid-cols-3" data-reveal="stagger">
          {/* portrait card */}
          <Link
            href="/about"
            data-reveal-item
            className="group relative min-h-[30rem] overflow-hidden rounded-[var(--radius-card)] bg-tint md:row-span-2 lg:min-h-[38rem]"
          >
            <Photo photo={media.portraitWhiteCoat} locale={locale} sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(9_61_85/0.85),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <span>
                <span className="text-kicker block text-ice">{t('photoLabel')}</span>
                <span className="mt-1 block text-[1.375rem] font-medium tracking-[-0.03em]">{brand.displayName}</span>
                <span className="block text-[0.875rem] text-white/75">{tc('specialty')}</span>
              </span>
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-navy">
                <Arrow className="w-4" />
              </span>
            </div>
          </Link>

          {/* pillars card */}
          <div data-reveal-item className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-white p-6 shadow-[inset_0_0_0_1px_var(--color-line)] lg:p-7">
            <div className="flex items-start justify-between gap-4">
              <p className="text-[1.0625rem] font-medium tracking-[-0.02em] text-navy">{t('pillarsLabel')}</p>
              <span className="rounded-full bg-tint px-3 py-1 text-[0.75rem] font-medium text-teal">{pillars.length}</span>
            </div>
            <ul className="space-y-4">
              {pillars.map((p, i) => (
                <li key={p.title.en} className="flex gap-4 border-t border-line pt-4">
                  <MedicalIcon name={PILLAR_ICON[i] ?? 'joint'} badge="tint" className="size-11" />
                  <span>
                    <span className="block font-medium text-navy">{p.title[locale]}</span>
                    <span className="mt-1 block text-[0.875rem] leading-relaxed text-charcoal">{p.text[locale]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* locations card – navy */}
          <div data-reveal-item className="on-dark flex flex-col justify-between gap-10 rounded-[var(--radius-card)] bg-navy p-6 text-white lg:row-span-2 lg:p-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="font-num text-[clamp(4rem,3rem+4vw,6.5rem)] leading-none text-white">{String(locations.length).padStart(2, '0')}</p>
                <MedicalIcon name="hospital" badge="white" className="size-14" />
              </div>
              <p className="mt-4 text-[1.375rem] font-medium tracking-[-0.03em]">{t('factLocations')}</p>
              <p className="mt-2 max-w-[22rem] text-[0.9375rem] leading-relaxed text-ice">{t('factLocationsText')}</p>
            </div>
            <div>
              <ul className="space-y-2">
                {locations.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white/8 px-4 py-3 text-[0.9375rem]">
                    <span className="font-medium">{l.name}</span>
                    <span className="flex items-center gap-1.5 text-ice">
                      <MapPin aria-hidden className="size-3.5" strokeWidth={1.75} />
                      {l.city[locale]}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <PhoneButton variant="light" />
              </div>
            </div>
          </div>

          {/* treatment areas card – ice gradient */}
          <div
            data-reveal-item
            className="flex flex-col justify-between gap-8 rounded-[var(--radius-card)] bg-ice/60 p-6 lg:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-num text-[clamp(4rem,3rem+4vw,6.5rem)] leading-none text-navy">{String(areas).padStart(2, '0')}</p>
              <MedicalIcon name="xray" badge="white" className="size-14" />
            </div>
            <div>
              <p className="text-[1.375rem] font-medium tracking-[-0.03em] text-navy">{t('factAreas')}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-charcoal">{t('factAreasText')}</p>
              <div className="mt-6">
                <ButtonLink href="/about" variant="navy" arrow>
                  {t('more')}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
