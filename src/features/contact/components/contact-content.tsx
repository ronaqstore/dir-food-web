import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FaqAccordion } from '@/components/common/faq-accordion';
import { PageHeroBanner } from '@/components/common/page-hero-banner';
import {
  IconArrowRight,
  IconBrandWhatsapp,
  IconBuildingStore,
  IconCheck,
  IconClock,
  IconExternalLink,
  IconMail,
  IconMapPin,
  IconPhone
} from '@/components/icons';
import { ADMIN_URL } from '@/config/env';
import {
  buildSupportWhatsAppUrl,
  SUPPORT_CHANNELS,
  SUPPORT_EMAILS,
  SUPPORT_MAP_URL
} from '@/config/site';
import { ContactForm } from './contact-form';
import { ContactTopicHub } from './contact-topic-hub';
import type { ContactContentProps, ContactTopicTileItem } from '@/types/pages';

const CONTACT_FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

export async function ContactContent({ locale, cities }: ContactContentProps) {
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'contactPage' }),
    getTranslations({ locale, namespace: 'nav' })
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbContact'), path: '/contact' }
  ];

  const topicTiles: ContactTopicTileItem[] = [
    {
      id: 'orderHelp',
      topic: 'orderHelp',
      title: t('topicTiles.orderHelp.title'),
      description: t('topicTiles.orderHelp.desc'),
      icon: 'search'
    },
    {
      id: 'deliveryArea',
      topic: 'deliveryArea',
      title: t('topicTiles.deliveryArea.title'),
      description: t('topicTiles.deliveryArea.desc'),
      icon: 'mapPin'
    },
    {
      id: 'listRestaurant',
      topic: 'listRestaurant',
      title: t('topicTiles.listRestaurant.title'),
      description: t('topicTiles.listRestaurant.desc'),
      icon: 'store'
    },
    {
      id: 'wrongMenu',
      topic: 'wrongMenu',
      title: t('topicTiles.wrongMenu.title'),
      description: t('topicTiles.wrongMenu.desc'),
      icon: 'warning'
    },
    {
      id: 'noReply',
      topic: 'noReply',
      title: t('topicTiles.noReply.title'),
      description: t('topicTiles.noReply.desc'),
      icon: 'whatsapp'
    },
    {
      id: 'other',
      topic: 'other',
      title: t('topicTiles.other.title'),
      description: t('topicTiles.other.desc'),
      icon: 'info'
    }
  ];

  const faqItems = CONTACT_FAQ_KEYS.map((key) => ({
    id: `contact-${key}`,
    question: t(`faqs.${key}.q`),
    answer: t(`faqs.${key}.a`)
  }));

  const partnerWhatsAppUrl = buildSupportWhatsAppUrl(t('whatsappPartnerPrefill'));

  return (
    <div className='w-full'>
      <PageHeroBanner
        breadcrumbs={breadcrumbs}
        badge={t('heroBadge')}
        badgeIcon={<IconBrandWhatsapp className='h-3.5 w-3.5 shrink-0' />}
        title={t('h1')}
        subtitle={t('intro')}
      />

      <section className='bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-8'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('topicHubEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('topicHubHeading')}
            </h2>
            <p className='text-sm sm:text-base text-muted-foreground'>{t('topicHubSubtitle')}</p>
          </div>
          <ContactTopicHub tiles={topicTiles} />
        </div>
      </section>

      <section className='border-y border-border/60 bg-muted/35 py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-5 md:grid-cols-3'>
            <div className='flex h-full flex-col justify-between gap-5 rounded-2xl border border-emerald-500/40 bg-card p-6 shadow-xs'>
              <div className='space-y-3'>
                <div className='flex items-center justify-between gap-2'>
                  <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'>
                    <IconBrandWhatsapp className='h-5 w-5' />
                  </div>
                  <span className='rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white'>
                    {t('fastestBadge')}
                  </span>
                </div>
                <h2 className='text-lg font-bold text-foreground'>{t('whatsappCardTitle')}</h2>
                <p className='text-xs sm:text-sm text-muted-foreground'>{t('whatsappCardDesc')}</p>
                <div className='flex flex-col gap-2 pt-1'>
                  {SUPPORT_CHANNELS.map((contact) => (
                    <div key={contact.phone} className='flex items-center justify-between gap-2'>
                      <a
                        href={contact.whatsappUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400'
                      >
                        <IconBrandWhatsapp className='h-4 w-4 shrink-0' />
                        <span dir='ltr'>{contact.display}</span>
                      </a>
                      <a
                        href={contact.telUrl}
                        aria-label={contact.display}
                        className='inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground'
                      >
                        <IconPhone className='h-3.5 w-3.5' />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className='flex h-full flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 shadow-xs'>
              <div className='space-y-3'>
                <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                  <IconMail className='h-5 w-5' />
                </div>
                <h2 className='text-lg font-bold text-foreground'>{t('emailCardTitle')}</h2>
                <p className='text-xs sm:text-sm text-muted-foreground'>{t('emailCardDesc')}</p>
                <div className='flex flex-col gap-2 pt-1'>
                  {SUPPORT_EMAILS.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className='inline-flex items-center gap-2 break-all text-sm font-semibold text-primary hover:underline'
                    >
                      <IconMail className='h-4 w-4 shrink-0' />
                      <span dir='ltr'>{email}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className='flex h-full flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 shadow-xs'>
              <div className='space-y-3'>
                <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                  <IconMapPin className='h-5 w-5' />
                </div>
                <h2 className='text-lg font-bold text-foreground'>{t('locationCardTitle')}</h2>
                <p className='text-sm font-semibold text-foreground'>{t('locationAreaValue')}</p>
                <p className='text-xs sm:text-sm leading-relaxed text-muted-foreground'>
                  {t('locationCardDesc')}
                </p>
                <div className='inline-flex items-center gap-2 text-xs font-medium text-muted-foreground pt-1'>
                  <IconClock className='h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400' />
                  <span>{t('supportHoursValue')}</span>
                </div>
              </div>
              {SUPPORT_MAP_URL ? (
                <a
                  href={SUPPORT_MAP_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background text-xs font-semibold text-foreground hover:bg-muted'
                >
                  <IconMapPin className='h-4 w-4' />
                  <span>{t('getDirections')}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section id='contact-form' className='scroll-mt-20 bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <ContactForm cities={cities} />
        </div>
      </section>

      <section className='border-t border-border/60 bg-muted/35 py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12'>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <div className='flex flex-col justify-between gap-5 rounded-2xl border border-border/80 bg-card p-6 sm:p-7'>
              <div className='space-y-3'>
                <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                  {t('dinersEyebrow')}
                </p>
                <h2 className='text-xl font-bold text-foreground'>{t('dinersHeading')}</h2>
                <ul className='space-y-2 text-sm text-muted-foreground'>
                  <li className='flex items-start gap-2'>
                    <IconCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                    <span>{t('dinersReasons.r1')}</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <IconCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                    <span>{t('dinersReasons.r2')}</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <IconCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                    <span>{t('dinersReasons.r3')}</span>
                  </li>
                </ul>
              </div>
              <Link
                href='/faq'
                className='inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400'
              >
                <span>{t('viewFaqLink')}</span>
                <IconArrowRight className='h-4 w-4 rtl:rotate-180' />
              </Link>
            </div>

            <div className='flex flex-col justify-between gap-5 rounded-2xl border border-emerald-500/25 bg-card p-6 sm:p-7'>
              <div className='space-y-3'>
                <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                  {t('ownersEyebrow')}
                </p>
                <h2 className='text-xl font-bold text-foreground'>{t('ownersHeading')}</h2>
                <p className='text-sm leading-relaxed text-muted-foreground'>{t('ownersBody')}</p>
              </div>
              <div className='flex flex-wrap items-center gap-3'>
                <a
                  href={partnerWhatsAppUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700'
                >
                  <IconBrandWhatsapp className='h-4 w-4' />
                  <span>{t('ownersCta')}</span>
                </a>
                <a
                  href={`${ADMIN_URL}/login`}
                  target='_blank'
                  rel='noopener noreferrer nofollow'
                  className='inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-4 text-xs sm:text-sm font-semibold text-foreground hover:bg-muted'
                >
                  <IconBuildingStore className='h-4 w-4 text-primary' />
                  <span>{t('portalLoginLink')}</span>
                  <IconExternalLink className='h-3.5 w-3.5 opacity-60' />
                </a>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-1 gap-8 border-t border-border/60 pt-12 lg:grid-cols-12 lg:gap-12'>
            <div className='space-y-2 lg:col-span-4'>
              <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                {t('faqEyebrow')}
              </p>
              <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
                {t('faqTitle')}
              </h2>
              <p className='text-sm leading-relaxed text-muted-foreground sm:text-base'>
                {t('faqSubtitle')}
              </p>
            </div>
            <div className='lg:col-span-8'>
              <FaqAccordion items={faqItems} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
