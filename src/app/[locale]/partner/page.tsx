import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import { PartnerPageView } from '@/features/partner/components/partner-page-view';
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  webPageJsonLd
} from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import type { LocalePageProps } from '@/types/pages';

export const revalidate = 3600;

const PARTNER_FAQ_KEYS = ['q1', 'q2', 'q3', 'q4'] as const;

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'partnerPage' });

  return buildPageMetadata({
    locale,
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/partner'
  });
}

export default async function PartnerPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'partnerPage' }),
    getTranslations({ locale, namespace: 'nav' })
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbPartner'), path: '/partner' }
  ];

  const faqSchema = faqPageJsonLd(
    PARTNER_FAQ_KEYS.map((key) => ({
      question: t(`faqs.${key}.q`),
      answer: t(`faqs.${key}.a`)
    }))
  );

  return (
    <div className='w-full'>
      <JsonLd
        id='ld-partner-org'
        data={{ '@context': 'https://schema.org', ...organizationJsonLd(t('metaDescription')) }}
      />
      <JsonLd
        id='ld-partner-page'
        data={webPageJsonLd(locale, t('metaTitle'), t('metaDescription'), '/partner')}
      />
      <JsonLd id='ld-partner-breadcrumb' data={breadcrumbJsonLd(locale, breadcrumbs)} />
      {faqSchema ? <JsonLd id='ld-partner-faq' data={faqSchema} /> : null}

      <PartnerPageView locale={locale} breadcrumbs={breadcrumbs} />
    </div>
  );
}
