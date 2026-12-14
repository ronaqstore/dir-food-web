import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FaqAccordion } from '@/components/common/faq-accordion';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import {
  IconArrowRight,
  IconBrandWhatsapp,
  IconBuildingStore,
  IconChevronRight,
  IconCircleCheck,
  IconLanguage,
  IconMapPin,
  IconSearch,
  IconShieldCheck,
  IconToolsKitchen2,
  IconTruckDelivery
} from '@/components/icons';
import { cn } from '@/lib/utils';
import { AboutHowItWorksStepper } from './about-how-it-works-stepper';
import type { AboutContentProps, AboutStatTile, AboutStepperItem } from '@/types/pages';

const BUYER_STEP_KEYS = ['b1', 'b2', 'b3', 'b4'] as const;
const OWNER_STEP_KEYS = ['o1', 'o2', 'o3', 'o4'] as const;
const SAFETY_TIP_KEYS = ['tip1', 'tip2', 'tip3'] as const;
const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

const VALUE_CARDS = [
  { key: 'v1', icon: IconToolsKitchen2 },
  { key: 'v2', icon: IconTruckDelivery },
  { key: 'v3', icon: IconShieldCheck },
  { key: 'v4', icon: IconBrandWhatsapp },
  { key: 'v5', icon: IconLanguage },
  { key: 'v6', icon: IconMapPin }
] as const;

const QUICK_DIRECTORY = [
  { href: '/restaurants', key: 'quickRestaurants', icon: IconBuildingStore },
  { href: '/faq', key: 'quickFaq', icon: IconCircleCheck },
  { href: '/partner', key: 'quickPartner', icon: IconToolsKitchen2 }
] as const;

const HIGHLIGHT_PILLS = ['pill1', 'pill2', 'pill3', 'pill4'] as const;

export async function AboutContent({ locale, stats, cities }: AboutContentProps) {
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'aboutPage' }),
    getTranslations({ locale, namespace: 'nav' })
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbAbout'), path: '/about' }
  ];

  const factTiles: AboutStatTile[] = [
    stats.restaurantsCount && stats.restaurantsCount >= 3
      ? { label: t('statRestaurants'), value: String(stats.restaurantsCount) }
      : { label: t('factAccountLabel'), value: t('factAccountValue') },
    { label: t('factOrderingLabel'), value: t('factOrderingValue') },
    stats.citiesCount && stats.citiesCount >= 2
      ? { label: t('statCities'), value: String(stats.citiesCount) }
      : { label: t('factVerifiedLabel'), value: t('factVerifiedValue') },
    { label: t('statLanguagesLabel'), value: t('statLanguagesValue') }
  ];

  const buyerSteps: AboutStepperItem[] = BUYER_STEP_KEYS.map((key) => ({
    id: key,
    title: t(`buyerSteps.${key}.title`),
    description: t(`buyerSteps.${key}.desc`)
  }));

  const ownerSteps: AboutStepperItem[] = OWNER_STEP_KEYS.map((key) => ({
    id: key,
    title: t(`ownerSteps.${key}.title`),
    description: t(`ownerSteps.${key}.desc`)
  }));

  const faqItems = FAQ_KEYS.map((key) => ({
    id: key,
    question: t(`faqs.${key}.q`),
    answer: t(`faqs.${key}.a`)
  }));

  return (
    <div className='w-full'>
      <section className='relative overflow-hidden border-b border-border/60 bg-gradient-to-br from-primary/10 via-background to-accent/15 py-10 sm:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-6'>
          <Breadcrumbs items={breadcrumbs} />
          <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12'>
            <div className='space-y-5 lg:col-span-7'>
              <span className='inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400'>
                <IconShieldCheck className='h-3.5 w-3.5 shrink-0' />
                <span>{t('heroBadge')}</span>
              </span>
              <h1 className='text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl'>
                {t('h1')}
              </h1>
              <p className='max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg'>
                {t('lead')}
              </p>
              <div className='flex flex-wrap items-center gap-3 pt-1'>
                <Link
                  href='/restaurants'
                  className='inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700'
                >
                  <IconBuildingStore className='h-4 w-4' />
                  <span>{t('ctaRestaurants')}</span>
                </Link>
                <Link
                  href='/partner'
                  className='inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted'
                >
                  <IconToolsKitchen2 className='h-4 w-4 text-primary' />
                  <span>{t('ctaPartner')}</span>
                </Link>
              </div>
            </div>

            <div className='lg:col-span-5'>
              <div className='rounded-3xl border border-emerald-500/25 bg-card/90 p-6 shadow-sm space-y-5'>
                <div className='flex items-center gap-3.5'>
                  <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xs'>
                    <IconBuildingStore className='h-6 w-6' />
                  </div>
                  <div>
                    <p className='text-base font-bold text-foreground'>{t('spotlightTitle')}</p>
                    <p className='text-xs text-muted-foreground'>{t('heroVisualCaption')}</p>
                  </div>
                </div>
                <div className='grid grid-cols-2 gap-2.5'>
                  {HIGHLIGHT_PILLS.map((pillKey) => (
                    <div
                      key={pillKey}
                      className='flex items-center gap-2 rounded-xl border border-border/70 bg-muted/40 px-3 py-2.5 text-xs font-medium text-foreground'
                    >
                      <IconCircleCheck className='h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                      <span>{t(`heroHighlights.${pillKey}`)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={t('statsHeading')} className='border-b border-border/60 bg-card/50 py-7 sm:py-9'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <dl className='grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse lg:divide-border'>
            {factTiles.map((tile, index) => (
              <div key={tile.label} className={cn('space-y-1', index > 0 && 'lg:ps-6')}>
                <dt className='text-xs font-medium text-muted-foreground'>{tile.label}</dt>
                <dd className='text-lg font-bold tracking-tight text-foreground sm:text-xl'>
                  {tile.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id='story' className='scroll-mt-20 bg-background py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('storyEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('storyHeading')}
            </h2>
            <p className='text-sm text-muted-foreground sm:text-base'>{t('storySubtitle')}</p>
          </div>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <div className='space-y-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-6 sm:p-7'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400'>
                <IconSearch className='h-5 w-5' />
              </div>
              <h3 className='text-lg font-bold text-foreground'>{t('problemTitle')}</h3>
              <p className='text-sm leading-relaxed text-muted-foreground sm:text-base'>
                {t('problemBody')}
              </p>
            </div>

            <div className='space-y-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-6 sm:p-7'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'>
                <IconCircleCheck className='h-5 w-5' />
              </div>
              <h3 className='text-lg font-bold text-foreground'>{t('solutionTitle')}</h3>
              <p className='text-sm leading-relaxed text-muted-foreground sm:text-base'>
                {t('solutionBody')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id='how-it-works' className='scroll-mt-20 border-y border-border/60 bg-muted/35 py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('howEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('howHeading')}
            </h2>
            <p className='text-sm text-muted-foreground sm:text-base'>{t('howSubtitle')}</p>
          </div>
          <AboutHowItWorksStepper
            buyersLabel={t('buyersTrackTitle')}
            ownersLabel={t('ownersTrackTitle')}
            buyerSteps={buyerSteps}
            ownerSteps={ownerSteps}
          />
        </div>
      </section>

      <section className='bg-background py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('whyEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('whyHeading')}
            </h2>
            <p className='text-sm text-muted-foreground sm:text-base'>{t('whySubtitle')}</p>
          </div>

          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {VALUE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className='flex h-full flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 p-6 transition-colors hover:border-emerald-500/35'
                >
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <h3 className='text-base font-bold text-foreground'>
                    {t(`values.${card.key}.title`)}
                  </h3>
                  <p className='text-sm leading-relaxed text-muted-foreground'>
                    {t(`values.${card.key}.desc`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id='trust' className='scroll-mt-20 border-y border-border/60 bg-muted/35 py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('trustEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('trustHeading')}
            </h2>
            <p className='text-sm text-muted-foreground sm:text-base'>{t('trustSubtitle')}</p>
          </div>

          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
            <div className='space-y-3 rounded-2xl border border-border/80 bg-card p-6 lg:col-span-5'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                <IconShieldCheck className='h-5 w-5' />
              </div>
              <p className='text-sm leading-relaxed text-muted-foreground sm:text-base'>
                {t('trustBody')}
              </p>
            </div>

            <div className='space-y-4 rounded-2xl border border-border/80 bg-card p-6 lg:col-span-7'>
              <h3 className='text-base font-bold text-foreground'>{t('safetyTipsTitle')}</h3>
              <ul className='space-y-3.5 text-sm text-muted-foreground sm:text-base'>
                {SAFETY_TIP_KEYS.map((tip) => (
                  <li key={tip} className='flex items-start gap-3'>
                    <IconCircleCheck className='mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400' />
                    <span>{t(`safetyTips.${tip}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-background py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12'>
          <div className='space-y-6'>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
              <div className='max-w-2xl space-y-2'>
                <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                  {t('whereEyebrow')}
                </p>
                <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
                  {t('whereHeading')}
                </h2>
                <p className='text-sm text-muted-foreground sm:text-base'>{t('whereSubtitle')}</p>
              </div>
              <Link
                href='/restaurants'
                className='inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400'
              >
                <span>{t('ctaRestaurants')}</span>
                <IconArrowRight className='h-4 w-4 rtl:rotate-180' />
              </Link>
            </div>

            <div className='flex flex-wrap gap-2.5'>
              {cities.map((city) => (
                <span
                  key={city.id}
                  className='inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs'
                >
                  <IconMapPin className='h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400' />
                  <span>{city.name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className='border-t border-border pt-10 space-y-5'>
            <div className='max-w-2xl space-y-1'>
              <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                {t('exploreEyebrow')}
              </p>
              <h3 className='text-lg font-bold text-foreground'>{t('exploreHeading')}</h3>
            </div>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
              {QUICK_DIRECTORY.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className='flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/5'
                  >
                    <span className='inline-flex min-w-0 items-center gap-2.5'>
                      <Icon className='h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                      <span className='truncate'>{t(item.key)}</span>
                    </span>
                    <IconChevronRight className='h-4 w-4 shrink-0 text-muted-foreground rtl:rotate-180' />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id='faq' className='scroll-mt-20 border-t border-border/60 bg-muted/35 py-14 lg:py-20'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12'>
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
