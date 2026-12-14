import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import { AboutContent } from '@/features/about/components/about-content';
import { getAboutPageData } from '@/features/about/lib/about-data';
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  webPageJsonLd
} from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import type { LocalePageProps } from '@/types/pages';

export const revalidate = 3600;

const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'aboutPage' });

  return buildPageMetadata({
    locale,
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/about'
  });
}

export default async function AboutPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav, data] = await Promise.all([
    getTranslations({ locale, namespace: 'aboutPage' }),
    getTranslations({ locale, namespace: 'nav' }),
    getAboutPageData()
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbAbout'), path: '/about' }
  ];

  const faqSchema = faqPageJsonLd(
    FAQ_KEYS.map((key) => ({
      question: t(`faqs.${key}.q`),
      answer: t(`faqs.${key}.a`)
    }))
  );

  return (
    <div className='w-full'>
      <JsonLd
        id='ld-about-org'
        data={{ '@context': 'https://schema.org', ...organizationJsonLd(t('metaDescription')) }}
      />
      <JsonLd
        id='ld-about-page'
        data={webPageJsonLd(locale, t('metaTitle'), t('metaDescription'), '/about', 'AboutPage')}
      />
      <JsonLd id='ld-about-breadcrumb' data={breadcrumbJsonLd(locale, breadcrumbs)} />
      {faqSchema ? <JsonLd id='ld-about-faq' data={faqSchema} /> : null}

      <AboutContent locale={locale} stats={data.stats} cities={data.cities} />
    </div>
  );
}
