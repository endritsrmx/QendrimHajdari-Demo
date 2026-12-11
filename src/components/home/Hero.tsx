import { getLocale, getTranslations } from "next-intl/server";
import { MapPin } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink, PhoneButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Arcs } from "@/components/ui/Wave";
import { KneeMark } from "@/components/brand/Logo";
import { media } from "@/content/media";
import { brand } from "@/config/brand";

export async function Hero() {
  const t = await getTranslations("home.hero");
  const tc = await getTranslations("common");
  const tn = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white pt-[6.5rem] lg:pt-[7.5rem]"
    >
      {/* soft ice-teal plane + rings behind the portrait */}
      <div
        aria-hidden
        className="absolute top-0 right-0 bottom-0 hidden w-[44%] rounded-bl-[12rem] bg-tint lg:block"
      />
      <Arcs className="absolute top-[18%] right-[-8rem] hidden size-[46rem] text-ice lg:block" />

      <div className="container-x relative grid-12 items-center gap-y-12 pb-14 lg:min-h-[calc(100svh-7.5rem)] lg:pb-20">
        <div className="col-span-4 lg:col-span-7 lg:pr-6">
          <div data-reveal="fade" data-reveal-start="top 100%">
            <Eyebrow>{t("kicker")}</Eyebrow>
          </div>
          <h1
            id="hero-title"
            className="text-display mt-6 lg:mt-8"
            data-reveal="lines"
            data-reveal-delay="0.1"
            data-reveal-start="top 100%"
          >
            <span className="reveal-mask">
              <span>{t("line1")}</span>
            </span>
            <span className="reveal-mask">
              <span className="text-teal italic">{t("line2")}</span>
            </span>
          </h1>
          <p
            className="text-lead mt-7 max-w-[36rem] text-charcoal lg:mt-9"
            data-reveal="fade"
            data-reveal-delay="0.35"
            data-reveal-start="top 100%"
          >
            {t("sub")}
          </p>
          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            data-reveal="fade"
            data-reveal-delay="0.45"
            data-reveal-start="top 100%"
          >
            <ButtonLink href="/book-appointment">{tc("consult")}</ButtonLink>
            <PhoneButton label={tn("callAria", { phone: brand.phone })} />
          </div>
          <p
            className="mt-8 flex items-center gap-2.5 text-[0.9375rem] text-charcoal"
            data-reveal="fade"
            data-reveal-delay="0.55"
            data-reveal-start="top 100%"
          >
            <MapPin
              aria-hidden
              className="size-4 text-teal"
              strokeWidth={1.75}
            />
            {t("locations")}
          </p>
        </div>

        <div
          className="relative col-span-4 lg:col-span-5"
          data-reveal="image"
          data-reveal-delay="0.2"
          data-reveal-start="top 100%"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:max-h-[74svh] lg:max-w-none">
            <div
              aria-hidden
              className="arch absolute inset-0 translate-x-3 -translate-y-3 border border-teal/40 lg:translate-x-5 lg:-translate-y-5"
            />
            <div className="arch absolute inset-0 overflow-hidden bg-tint shadow-[0_30px_60px_-30px_rgb(12_77_106/0.45)]">
              <div className="absolute inset-0" data-reveal-zoom>
                <Photo
                  photo={media.portraitOperatingRoom}
                  locale={locale}
                  priority
                  sizes="(min-width: 1024px) 38vw, 92vw"
                />
              </div>
            </div>
          </div>
          {/* signature card */}
          <div className="absolute bottom-6 left-4 flex items-center gap-3.5 rounded-2xl bg-white/95 py-3 pr-5 pl-3 shadow-[0_0_0_1px_var(--color-line),0_20px_40px_-24px_rgb(12_77_106/0.45)] sm:left-[calc(50%-15rem+1rem)] lg:-left-10 lg:bottom-12">
            <KneeMark className="size-11" />
            <span className="flex flex-col">
              <span className="font-serif text-[1.0625rem] leading-tight text-navy">
                {brand.displayName}
              </span>
              <span className="text-[0.8125rem] text-charcoal">
                {tc("specialty")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
