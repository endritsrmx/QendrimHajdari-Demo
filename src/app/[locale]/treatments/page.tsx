import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { media } from '@/content/media';
import { GroupIcon } from "@/components/ui/GroupIcon";
import { PageHero } from "@/components/layout/PageHero";
import { Illustration } from "@/components/ui/Illustration";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MedicalNotice } from "@/components/ui/MedicalNotice";
import { treatments } from "@/content/treatments";
import { filterRenderable } from "@/lib/content";
import { specialtyGroups } from "@/content/specialties";
import { Arrow } from "@/components/ui/Arrow";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    title: t("treatments.title"),
    description: t("treatments.description"),
    pathname: "/treatments",
    siteName: t("siteName"),
  });
}

export default async function TreatmentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("treatments");
  const tn = await getTranslations("nav");
  const tc = await getTranslations("common");
  const items = filterRenderable(treatments);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: tn("home"), url: absoluteUrl(locale, "/") },
          { name: tn("treatments"), url: absoluteUrl(locale, "/treatments") },
        ])}
      />
      <PageHero image={media.orTeamKneeReplacement}
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
        crumbs={[{ label: tn("treatments") }]}
        aside={
          <p className="leading-relaxed">
            {t("spectrumNote")}
          </p>
        }
      />
      <section aria-label={tn("treatments")} className="section-y bg-mist">
        <div className="container-x">
          {items.length === 0 && (
            <p className="text-charcoal">{tc("contentInReview")}</p>
          )}
          <div className="flex flex-col gap-4 lg:gap-6">
            {specialtyGroups.map((g, gi) => {
              const groupItems = items.filter((tr) =>
                (g.treatments as string[]).includes(tr.id),
              );
              if (groupItems.length === 0) return null;
              return (
                <section
                  key={g.id}
                  id={g.id}
                  aria-labelledby={`group-${g.id}`}
                  className="grid-12 gap-y-8 rounded-[var(--radius-media)] bg-white p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-10 lg:p-12"
                >
                  <div className="col-span-4 lg:col-span-4">
                    <div className="flex items-center gap-4">
                      <span className="grid size-16 place-items-center rounded-full bg-tint">
                        <GroupIcon id={g.id} className="size-14" />
                      </span>
                      <span className="font-num text-[0.875rem] text-teal">
                        {String(gi + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 id={`group-${g.id}`} className="text-h2 mt-3">
                      {g.title[locale]}
                    </h2>
                    <p className="mt-4 max-w-sm text-[0.9375rem] text-charcoal">
                      {g.text[locale]}
                    </p>
                  </div>
                  <ul
                    className="col-span-4 grid gap-4 sm:grid-cols-2 lg:col-span-8"
                    data-reveal="stagger"
                  >
                    {groupItems.map((tr) => {
                      const wide = groupItems.length === 1;
                      return (
                        <li
                          key={tr.id}
                          data-reveal-item
                          className={wide ? "sm:col-span-2" : undefined}
                        >
                          <article
                            className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-tint ${wide ? "sm:flex-row" : ""}`}
                          >
                            <div
                              className={
                                wide
                                  ? "aspect-[4/3] sm:aspect-auto sm:w-[42%] sm:shrink-0"
                                  : "aspect-[4/3]"
                              }
                            >
                              <Illustration
                                id={tr.illustration}
                                label={tr.title[locale]}
                                caption={tc("illustration")}
                              />
                            </div>
                            <div
                              className={`flex flex-1 flex-col bg-white p-6 shadow-[inset_0_0_0_1px_var(--color-line)] ${wide ? "rounded-b-[var(--radius-card)] sm:rounded-b-none sm:rounded-r-[var(--radius-card)] sm:p-8" : "rounded-b-[var(--radius-card)]"}`}
                            >
                              <h3 className="text-h3 transition-colors group-hover:text-teal">
                                {tr.title[locale]}
                              </h3>
                              <p className="mt-3 text-[0.9375rem] text-charcoal">
                                {tr.cardText[locale]}
                              </p>
                              <StatusBadge
                                status={tr.status}
                                className="mt-3"
                              />
                              <Link
                                href={{
                                  pathname: "/treatments/[slug]",
                                  params: { slug: tr.slug[locale] },
                                }}
                                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[0.875rem] font-medium text-teal after:absolute after:inset-0 after:content-['']"
                              >
                                <span className="link-underline">
                                  {tc("exploreTreatment")}
                                </span>
                                <Arrow className="w-5" />
                              </Link>
                            </div>
                          </article>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
          <MedicalNotice className="mt-16 max-w-3xl" />
        </div>
      </section>
    </>
  );
}
