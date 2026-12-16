import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { ComponentProps } from 'react';

type Href = ComponentProps<typeof Link>['href'];

export async function Breadcrumbs({ items, tone = 'dark' }: { items: { label: string; href?: Href }[]; tone?: 'dark' | 'light' }) {
  const t = await getTranslations('nav');
  return (
    <nav aria-label={t('breadcrumb')} className={tone === 'dark' ? 'text-[0.8125rem] text-charcoal' : 'text-[0.8125rem] text-white/75'}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <li>
          <Link href="/" className="link-underline">
            {t('home')}
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3">
            <span aria-hidden className={tone === 'dark' ? 'size-1 rotate-45 bg-teal' : 'size-1 rotate-45 bg-ice'} />
            {item.href ? (
              <Link href={item.href} className="link-underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === 'dark' ? 'text-navy' : 'text-white'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
