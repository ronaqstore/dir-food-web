import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import { FaqPageView } from '@/features/faq/components/faq-page-view';
import { buildFaqGroups, flattenFaqEntries } from '@/features/faq/lib/faq-data';
import { breadcrumbJsonLd, faqPageJsonLd, organizationJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import type { LocalePageProps } from '@/types/pages';

export const revalidate = 3600;

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faqPage' });

  return buildPageMetadata({
    locale,
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/faq'
  });
}

export default async function FaqPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'faqPage' }),
    getTranslations({ locale, namespace: 'nav' })
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbFaq'), path: '/faq' }
  ];

  const faqSchema = faqPageJsonLd(flattenFaqEntries(buildFaqGroups(t)));

  return (
    <div className='w-full'>
      <JsonLd
        id='ld-faq-org'
        data={{ '@context': 'https://schema.org', ...organizationJsonLd(t('metaDescription')) }}
      />
      <JsonLd id='ld-faq-breadcrumb' data={breadcrumbJsonLd(locale, breadcrumbs)} />
      {faqSchema ? <JsonLd id='ld-faq-page' data={faqSchema} /> : null}

      <FaqPageView locale={locale} breadcrumbs={breadcrumbs} />
    </div>
  );
}
