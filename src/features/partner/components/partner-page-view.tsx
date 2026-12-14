import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FaqAccordion } from '@/components/common/faq-accordion';
import { PageHeroBanner } from '@/components/common/page-hero-banner';
import {
  IconArrowRight,
  IconBuildingStore,
  IconCheck,
  IconExternalLink,
  IconHeartHandshake,
  IconShieldCheck,
  IconSparkles
} from '@/components/icons';
import { ADMIN_URL } from '@/config/env';
import type { PartnerPageViewProps } from '@/types/pages';

const BENEFIT_KEYS = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'] as const;
const STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'] as const;
const REQUIREMENT_KEYS = ['r1', 'r2', 'r3', 'r4'] as const;
const PARTNER_FAQ_KEYS = ['q1', 'q2', 'q3', 'q4'] as const;

export async function PartnerPageView({ locale, breadcrumbs }: PartnerPageViewProps) {
  const t = await getTranslations({ locale, namespace: 'partnerPage' });
  const ownerRegisterUrl = `${ADMIN_URL}/register`;

  const faqItems = PARTNER_FAQ_KEYS.map((key) => ({
    id: `partner-${key}`,
    question: t(`faqs.${key}.q`),
    answer: t(`faqs.${key}.a`)
  }));

  return (
    <div className='w-full'>
      <PageHeroBanner
        breadcrumbs={breadcrumbs}
        badge={t('eyebrow')}
        badgeIcon={<IconHeartHandshake className='h-3.5 w-3.5 shrink-0' />}
        title={t('h1')}
        subtitle={t('heroSub')}
      >
        <div className='flex flex-wrap items-center gap-3 pt-2'>
          <a
            href={ownerRegisterUrl}
            target='_blank'
            rel='noopener noreferrer nofollow'
            className='inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700'
          >
            <IconBuildingStore className='h-4 w-4' />
            <span>{t('portalCta')}</span>
            <IconExternalLink className='h-3.5 w-3.5 opacity-80' />
          </a>
        </div>
      </PageHeroBanner>

      <section className='bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-8'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('benefitsEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('benefitsHeading')}
            </h2>
          </div>

          <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {BENEFIT_KEYS.map((key) => (
              <li
                key={key}
                className='flex items-start gap-3.5 rounded-2xl border border-border/80 bg-card p-5 shadow-xs'
              >
                <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                  <IconCheck className='h-4 w-4' />
                </span>
                <div className='space-y-1'>
                  <h3 className='text-sm font-bold text-foreground sm:text-base'>
                    {t(`benefits.${key}.title`)}
                  </h3>
                  <p className='text-xs sm:text-sm leading-relaxed text-muted-foreground'>
                    {t(`benefits.${key}.desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className='border-y border-border/60 bg-muted/35 py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-8'>
          <div className='max-w-2xl space-y-2'>
            <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
              {t('stepsEyebrow')}
            </p>
            <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              {t('stepsHeading')}
            </h2>
          </div>

          <ol className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5'>
            {STEP_KEYS.map((key, index) => (
              <li
                key={key}
                className='flex flex-col gap-3 rounded-2xl border border-border/80 bg-card p-5'
              >
                <span className='inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600/15 text-xs font-bold text-emerald-700 dark:text-emerald-400'>
                  {index + 1}
                </span>
                <p className='text-sm leading-relaxed text-foreground'>{t(`steps.${key}`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
            <div className='space-y-4 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 lg:col-span-7'>
              <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                {t('requirementsEyebrow')}
              </p>
              <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
                {t('requirementsHeading')}
              </h2>
              <ul className='space-y-3 pt-2'>
                {REQUIREMENT_KEYS.map((key) => (
                  <li key={key} className='flex items-start gap-3 text-sm sm:text-base text-muted-foreground'>
                    <IconShieldCheck className='mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400' />
                    <span>{t(`requirements.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='flex flex-col justify-between gap-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6 sm:p-8 lg:col-span-5'>
              <div className='space-y-3'>
                <div className='inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400'>
                  <IconSparkles className='h-4 w-4' />
                  <span>{t('feesEyebrow')}</span>
                </div>
                <h2 className='text-2xl font-bold tracking-tight text-foreground'>
                  {t('feesHeading')}
                </h2>
                <p className='text-sm sm:text-base leading-relaxed text-muted-foreground'>
                  {t('feesBody')}
                </p>
              </div>
              <div className='flex flex-wrap gap-4 border-t border-emerald-500/20 pt-4 text-sm font-semibold'>
                <Link
                  href='/terms'
                  className='inline-flex items-center gap-1.5 text-emerald-700 hover:underline dark:text-emerald-400'
                >
                  <span>{t('termsLink')}</span>
                  <IconArrowRight className='h-4 w-4 rtl:rotate-180' />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='border-t border-border/60 bg-muted/35 py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
            <div className='space-y-2 lg:col-span-4'>
              <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
                {t('faqEyebrow')}
              </p>
              <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
                {t('faqHeading')}
              </h2>
              <p className='text-sm leading-relaxed text-muted-foreground'>{t('faqSubtitle')}</p>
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
