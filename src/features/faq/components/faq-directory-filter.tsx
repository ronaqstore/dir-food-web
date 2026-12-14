'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { FaqAccordion } from '@/components/common/faq-accordion';
import { IconArrowRight, IconHelpCircle, IconSearch, IconX } from '@/components/icons';
import type { FaqDirectoryFilterProps } from '@/types/pages';

export function FaqDirectoryFilter({ groups }: FaqDirectoryFilterProps) {
  const t = useTranslations('faqPage');
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q)
        )
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, query]);

  return (
    <div className='space-y-10'>
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div className='relative w-full md:max-w-md'>
          <IconSearch className='pointer-events-none absolute top-1/2 inset-s-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
          <input
            type='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
            className='h-11 w-full rounded-xl border border-border bg-card ps-10 pe-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
          />
          {query ? (
            <button
              type='button'
              onClick={() => setQuery('')}
              aria-label={t('clearSearch')}
              className='absolute top-1/2 inset-e-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer'
            >
              <IconX className='h-4 w-4' />
            </button>
          ) : null}
        </div>

        <nav aria-label={t('categoriesLabel')} className='flex flex-wrap gap-2'>
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className='inline-flex h-9 items-center rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-emerald-400'
            >
              {group.title}
            </a>
          ))}
        </nav>
      </div>

      {filteredGroups.length === 0 ? (
        <div className='rounded-2xl border border-border bg-card p-10 text-center space-y-3'>
          <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground'>
            <IconHelpCircle className='h-6 w-6' />
          </div>
          <h2 className='text-lg font-bold text-foreground'>{t('emptyTitle')}</h2>
          <p className='mx-auto max-w-md text-sm text-muted-foreground'>{t('emptyDesc')}</p>
          <button
            type='button'
            onClick={() => setQuery('')}
            className='inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-4 text-xs font-semibold text-foreground hover:bg-muted cursor-pointer'
          >
            {t('clearSearch')}
          </button>
        </div>
      ) : (
        <div className='space-y-12'>
          {filteredGroups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              className='scroll-mt-24 grid grid-cols-1 gap-6 border-b border-border/60 pb-10 last:border-b-0 last:pb-0 lg:grid-cols-12'
            >
              <div className='space-y-3 lg:col-span-4'>
                <h2 className='text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                  {group.title}
                </h2>
                <p className='text-sm leading-relaxed text-muted-foreground'>
                  {group.description}
                </p>
                {group.linkHref && group.linkLabel ? (
                  <Link
                    href={group.linkHref}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400'
                  >
                    <span>{group.linkLabel}</span>
                    <IconArrowRight className='h-4 w-4 rtl:rotate-180' />
                  </Link>
                ) : null}
              </div>
              <div className='lg:col-span-8'>
                <FaqAccordion items={group.items} />
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
