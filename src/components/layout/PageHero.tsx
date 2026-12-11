import type { ComponentProps, ReactNode } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Arcs } from '@/components/ui/Wave';
import { Link } from '@/i18n/navigation';

type Href = ComponentProps<typeof Link>['href'];

/** Shared subpage hero: breadcrumbs, kicker, large serif title, lead – on white with the ice-teal arc motif. */
export async function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: { label: string; href?: Href }[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-white pt-28 pb-14 lg:pt-40 lg:pb-24">
      <div aria-hidden className="absolute top-0 right-0 hidden h-full w-[30%] rounded-bl-[10rem] bg-tint lg:block" />
      <Arcs className="absolute -top-40 -right-40 hidden size-[38rem] text-ice lg:block" />
      <div className="container-x relative">
        <div data-reveal="fade" data-reveal-start="top 100%">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="grid-12 mt-10 gap-y-10 lg:mt-16">
          <div className="col-span-4 lg:col-span-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="page-title" className="text-h1 mt-5" data-reveal="lines" data-reveal-delay="0.1" data-reveal-start="top 100%">
              <span className="reveal-mask">
                <span>{title}</span>
              </span>
            </h1>
            {lead && (
              <p className="text-lead mt-7 max-w-2xl text-charcoal" data-reveal="fade" data-reveal-delay="0.3" data-reveal-start="top 100%">
                {lead}
              </p>
            )}
            {children}
          </div>
          {aside && <div className="relative col-span-4 self-end lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
