import { getLocale, getTranslations } from 'next-intl/server';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';
import { TestimonialSlider } from '@/components/testimonials/TestimonialSlider';
import { testimonials } from '@/content/testimonials';
import { isPublicStatus } from '@/lib/content';
import { site } from '@/config/site';

/**
 * Only real, consented testimonials are shown. Without them the section is not rendered publicly;
 * in preview mode a clearly marked "not publishable" placeholder is shown instead.
 */
export function getPublishableTestimonials() {
  return testimonials.filter((x) => isPublicStatus(x.status) && x.consentReference);
}

export async function TestimonialsSection() {
  const items = getPublishableTestimonials();
  // Only real, consented and approved testimonials – otherwise the section is simply absent.
  if (!site.testimonialsPublished || items.length === 0) return null;

  const t = await getTranslations('home.testimonials');
  const locale = (await getLocale()) as 'sq' | 'en';

  return (
    <Section tone="white" labelledBy="testimonials-title">
      <div className="container-x">
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <h2 id="testimonials-title" className="sr-only">
          {t('title')}
        </h2>
        <div className="mt-10">
          <TestimonialSlider
            label={t('title')}
            items={items.map((x) => ({ id: x.id, quote: x.quote[locale], attribution: x.attribution[locale] }))}
          />
        </div>
      </div>
    </Section>
  );
}
