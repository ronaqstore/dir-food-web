import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
  IconBrandWhatsapp,
  IconBuildingStore,
  IconMail
} from '@/components/icons';
import { ADMIN_URL } from '@/config/env';
import { SUPPORT_CHANNELS, SUPPORT_EMAILS } from '@/config/site';
import type { FooterGroupItem } from '@/types/pages';
import { FooterBackToTop } from './footer-back-to-top';
import { FooterLinkView } from './footer-link-view';
import { FooterMobileAccordions } from './footer-mobile-accordions';

export function AppFooter() {
  const t = useTranslations();

  const footerGroups: FooterGroupItem[] = [
    {
      id: 'discover',
      title: t('footer.discoverTitle'),
      items: [
        { id: 'home', href: '/', label: t('nav.home') },
        { id: 'restaurants', href: '/restaurants', label: t('nav.restaurants') },
        { id: 'how-it-works', href: '/about#how-it-works', label: t('footer.linkHowToOrder') },
        { id: 'cart', href: '/cart', label: t('nav.cart') }
      ]
    },
    {
      id: 'support',
      title: t('footer.supportTitle'),
      items: [
        { id: 'faq', href: '/faq', label: t('footer.linkFaq') },
        { id: 'contact', href: '/contact', label: t('footer.linkContactUs') },
        { id: 'safety', href: '/about#trust', label: t('footer.linkSafetyTips') }
      ]
    },
    {
      id: 'company',
      title: t('footer.companyTitle'),
      items: [
        { id: 'about', href: '/about', label: t('footer.linkAboutUs') },
        { id: 'story', href: '/about#story', label: t('footer.linkOurStory') },
        { id: 'privacy', href: '/privacy', label: t('footer.linkPrivacy') },
        { id: 'terms', href: '/terms', label: t('footer.linkTerms') }
      ]
    },
    {
      id: 'partners',
      title: t('footer.partnersTitle'),
      items: [
        { id: 'partner', href: '/partner', label: t('footer.linkListRestaurant') },
        {
          id: 'list-inquiry',
          href: '/contact?topic=listRestaurant',
          label: t('footer.linkPartnerInquiry')
        },
        {
          id: 'owner-login',
          href: `${ADMIN_URL}/login`,
          label: t('footer.linkOwnerPortal'),
          external: true,
          nofollow: true
        }
      ]
    }
  ];

  return (
    <footer className='border-t border-border/70 bg-muted/35 text-card-foreground pb-24 sm:pb-8'>
      <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 space-y-10'>
        <div className='grid grid-cols-1 gap-10 md:grid-cols-12'>
          <div className='space-y-4 md:col-span-4'>
            <Link href='/' className='inline-flex items-center gap-2.5 group'>
              <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs transition-transform group-hover:scale-105'>
                <IconBuildingStore className='h-5 w-5' />
              </div>
              <div>
                <p className='text-base font-bold tracking-tight text-foreground'>
                  {t('brand.name')}
                </p>
                <p className='text-[11px] font-medium text-muted-foreground'>
                  {t('brand.regionBadge')}
                </p>
              </div>
            </Link>

            <p className='max-w-sm text-xs sm:text-sm leading-relaxed text-muted-foreground'>
              {t('brand.tagline')}
            </p>

            <div className='space-y-2 pt-1'>
              <p className='text-xs font-semibold text-foreground'>{t('brand.support')}</p>
              <div className='space-y-1.5'>
                <div className='flex flex-wrap items-center gap-2'>
                  {SUPPORT_CHANNELS.map((contact) => (
                    <a
                      key={contact.phone}
                      href={contact.whatsappUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400'
                    >
                      <IconBrandWhatsapp className='size-3.5 shrink-0 text-emerald-500' />
                      <span dir='ltr'>{contact.display}</span>
                    </a>
                  ))}
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  {SUPPORT_EMAILS.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className='inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary'
                    >
                      <IconMail className='size-3.5 shrink-0 text-primary' />
                      <span dir='ltr' className='break-all'>{email}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className='hidden gap-8 md:col-span-8 md:grid md:grid-cols-2 lg:grid-cols-4'>
            {footerGroups.map((group) => (
              <nav key={group.id} aria-label={group.title} className='space-y-3'>
                <h3 className='text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400'>
                  {group.title}
                </h3>
                <ul className='space-y-2.5'>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <FooterLinkView
                        item={item}
                        className='inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className='md:hidden'>
            <FooterMobileAccordions groups={footerGroups} />
          </div>
        </div>

        <div className='flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row'>
          <p className='text-center sm:text-start'>{t('brand.copyright')}</p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <Link href='/privacy' className='transition-colors hover:text-foreground'>
              {t('footer.linkPrivacy')}
            </Link>
            <Link href='/terms' className='transition-colors hover:text-foreground'>
              {t('footer.linkTerms')}
            </Link>
            <Link href='/contact' className='transition-colors hover:text-foreground'>
              {t('footer.linkContactUs')}
            </Link>
            <FooterBackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
