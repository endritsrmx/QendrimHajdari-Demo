import { getLocale, getTranslations } from 'next-intl/server';
import { Phone } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink, telHref } from '@/components/ui/Button';
import { LocationCard } from '@/components/locations/LocationCard';
import { ContactForm } from '@/components/forms/ContactForm';
import { MedicalIcon } from '@/components/icons/MedicalIcon';
import { locations } from '@/config/locations';
import { brand } from '@/config/brand';

/** Locations (Prishtinë & Gjilan) + direct call + the existing contact form. */
export async function ContactSection() {
  const t = await getTranslations('home.contact');
  const tc = await getTranslations('common');
  const tn = await getTranslations('nav');
  const locale = (await getLocale()) as 'sq' | 'en';

  return (
    <section id="kontakt" aria-labelledby="contact-title" className="section-y bg-mist pt-0">
      <div className="container-x">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-4 lg:col-span-7">
            <Eyebrow>{t('kicker')}</Eyebrow>
            <h2 id="contact-title" className="text-h1 mt-5 max-w-[15ch]" data-reveal="text">
              {t.rich('title', { em: (c) => <em className="text-teal">{c}</em> })}
            </h2>
          </div>
          <p className="col-span-4 text-charcoal lg:col-span-4 lg:col-start-9" data-reveal="fade">
            {t('lead')}
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6" data-reveal="stagger">
          {locations.map((l, i) => (
            <LocationCard key={l.id} location={l} index={i} />
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          <div className="on-dark relative flex flex-col justify-between gap-10 overflow-hidden rounded-[var(--radius-card)] bg-navy p-8 text-ice sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[0.9375rem] font-medium text-ice">{t('callTitle')}</p>
              <a
                href={telHref()}
                aria-label={tn('callAria', { phone: brand.phone })}
                className="font-num mt-5 flex items-center gap-4 text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-none text-white hover:text-ice"
              >
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Phone aria-hidden className="size-6 text-white" strokeWidth={1.75} />
                </span>
                {brand.phone}
              </a>
              <ul className="mt-10 space-y-4 border-t border-navy-line pt-6 text-[0.9375rem]">
                {locations.map((l) => (
                  <li key={l.id} className="flex items-baseline justify-between gap-4">
                    <span className="text-white">{l.name}</span>
                    <span>{l.city[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ButtonLink href="/book-appointment" variant="light" arrow className="self-start">
              {tc('consult')}
            </ButtonLink>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-4">
              <MedicalIcon name="consult" badge="tint" className="size-12" />
              <h3 className="text-h3">{t('formTitle')}</h3>
            </div>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
