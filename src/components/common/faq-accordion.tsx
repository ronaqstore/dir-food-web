'use client';

import { useState } from 'react';
import { IconChevronDown } from '@/components/icons';
import { cn } from '@/lib/utils';
import type { FaqAccordionProps } from '@/types/pages';

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openKey, setOpenKey] = useState<string | null>(items[0]?.id ?? 'faq-0');

  function handleToggle(key: string) {
    setOpenKey((prev) => (prev === key ? null : key));
  }

  return (
    <div className='divide-y divide-border overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs'>
      {items.map((item, idx) => {
        const key = item.id ?? `faq-${idx}`;
        const isOpen = openKey === key;
        const triggerId = `faq-trigger-${key}`;
        const panelId = `faq-panel-${key}`;

        return (
          <div key={key} className={cn('transition-colors', isOpen && 'bg-emerald-500/[0.03]')}>
            <h3>
              <button
                id={triggerId}
                type='button'
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(key)}
                className='flex min-h-13 w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-foreground transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset cursor-pointer sm:px-6 sm:text-base'
              >
                <span className='flex items-baseline gap-3'>
                  <span className='font-mono text-xs font-medium text-emerald-600/80 dark:text-emerald-400/80'>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.question}</span>
                </span>
                <IconChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                    isOpen && 'rotate-180 text-emerald-600 dark:text-emerald-400'
                  )}
                />
              </button>
            </h3>
            <section
              id={panelId}
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className='ps-12 pe-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:ps-13 sm:pe-6'
            >
              {item.answer}
            </section>
          </div>
        );
      })}
    </div>
  );
}
