'use client';

import { IconChevronDown } from '@/components/icons';
import { FooterLinkView } from './footer-link-view';
import type { FooterMobileAccordionsProps } from '@/types/pages';

export function FooterMobileAccordions({ groups }: FooterMobileAccordionsProps) {
  return (
    <div className='divide-y divide-border/70 border-y border-border/70 md:hidden'>
      {groups.map((group) => (
        <details key={group.id} className='group'>
          <summary className='flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden'>
            <span>{group.title}</span>
            <IconChevronDown className='h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180' />
          </summary>
          <nav aria-label={group.title} className='pb-3'>
            <ul className='space-y-1'>
              {group.items.map((item) => (
                <li key={item.id}>
                  <FooterLinkView
                    item={item}
                    className='flex min-h-10 items-center justify-between gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
                  />
                </li>
              ))}
            </ul>
          </nav>
        </details>
      ))}
    </div>
  );
}
