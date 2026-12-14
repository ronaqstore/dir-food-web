'use client';

import { useTranslations } from 'next-intl';
import {
  IconAlertTriangle,
  IconArrowRight,
  IconBrandWhatsapp,
  IconBuildingStore,
  IconInfoCircle,
  IconMapPin,
  IconSearch
} from '@/components/icons';
import { buildSupportWhatsAppUrl } from '@/config/site';
import type { ContactTopicHubProps, ContactTopicIconKey } from '@/types/pages';

function renderTopicIcon(icon: ContactTopicIconKey) {
  switch (icon) {
    case 'search':
      return <IconSearch className='h-5 w-5' />;
    case 'mapPin':
      return <IconMapPin className='h-5 w-5' />;
    case 'store':
      return <IconBuildingStore className='h-5 w-5' />;
    case 'warning':
      return <IconAlertTriangle className='h-5 w-5' />;
    case 'whatsapp':
      return <IconBrandWhatsapp className='h-5 w-5' />;
    case 'info':
      return <IconInfoCircle className='h-5 w-5' />;
  }
}

export function ContactTopicHub({ tiles }: ContactTopicHubProps) {
  const t = useTranslations('contactPage');

  function handleSelectTopic(topic: string) {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent('contact-select-topic', { detail: { topic } }));
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {tiles.map((tile) => {
        const whatsappHref = buildSupportWhatsAppUrl(`${t('whatsappTopicPrefix')}: ${tile.title}`);
        return (
          <article
            key={tile.id}
            className='flex h-full flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-colors hover:border-emerald-500/40'
          >
            <div className='space-y-3'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                {renderTopicIcon(tile.icon)}
              </div>
              <h3 className='text-lg font-bold text-foreground'>{tile.title}</h3>
              <p className='text-sm leading-relaxed text-muted-foreground'>{tile.description}</p>
            </div>

            <div className='flex items-center justify-between gap-2 border-t border-border/50 pt-3'>
              <button
                type='button'
                onClick={() => handleSelectTopic(tile.topic)}
                className='inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/10 dark:text-emerald-400 cursor-pointer'
              >
                <span>{t('heroSendMessage')}</span>
                <IconArrowRight className='h-3.5 w-3.5 rtl:rotate-180' />
              </button>
              <a
                href={whatsappHref}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
              >
                <IconBrandWhatsapp className='h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400' />
                <span>{t('whatsappCardTitle')}</span>
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
