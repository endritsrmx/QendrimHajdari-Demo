import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { physicianSchema, clinicSchemas } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { IntroLoader } from '@/components/intro/IntroLoader';
import { Hero } from '@/components/home/Hero';
import { DoctorSection } from '@/components/home/DoctorSection';
import { SpecialtiesShowcase } from '@/components/home/SpecialtiesShowcase';
import { Journey } from '@/components/home/Journey';
import { Insights } from '@/components/home/Insights';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { ContactSection } from '@/components/home/ContactSection';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, title: t('home.title'), description: t('home.description'), pathname: '/', siteName: t('siteName') });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <IntroLoader />
      <JsonLd data={[physicianSchema(locale, absoluteUrl(locale, '/')), ...clinicSchemas(locale)]} />
      <Hero />
      <DoctorSection />
      <SpecialtiesShowcase />
      <Journey />
      <Insights />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
