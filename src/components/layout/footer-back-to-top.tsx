'use client';

import { useTranslations } from 'next-intl';
import { IconChevronDown } from '@/components/icons';

export function FooterBackToTop() {
  const t = useTranslations('footer');

  function handleScrollTop() {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  return (
    <button
      type='button'
      onClick={handleScrollTop}
      aria-label={t('backToTop')}
      className='inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer'
    >
      <span>{t('backToTop')}</span>
      <IconChevronDown className='h-3.5 w-3.5 rotate-180' />
    </button>
  );
}
