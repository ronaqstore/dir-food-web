import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import { ContactContent } from '@/features/contact/components/contact-content';
import { getContactCities } from '@/features/contact/lib/contact-data';
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  webPageJsonLd
} from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import type { LocalePageProps } from '@/types/pages';

export const revalidate = 3600;

const CONTACT_FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contactPage' });

  return buildPageMetadata({
    locale,
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/contact'
  });
}

export default async function ContactPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav, cities] = await Promise.all([
    getTranslations({ locale, namespace: 'contactPage' }),
    getTranslations({ locale, namespace: 'nav' }),
    getContactCities()
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('breadcrumbContact'), path: '/contact' }
  ];

  const faqSchema = faqPageJsonLd(
    CONTACT_FAQ_KEYS.map((key) => ({
      question: t(`faqs.${key}.q`),
      answer: t(`faqs.${key}.a`)
    }))
  );

  return (
    <div className='w-full'>
      <JsonLd
        id='ld-contact-org'
        data={{ '@context': 'https://schema.org', ...organizationJsonLd(t('metaDescription')) }}
      />
      <JsonLd
        id='ld-contact-page'
        data={webPageJsonLd(
          locale,
          t('metaTitle'),
          t('metaDescription'),
          '/contact',
          'ContactPage'
        )}
      />
      <JsonLd id='ld-contact-breadcrumb' data={breadcrumbJsonLd(locale, breadcrumbs)} />
      {faqSchema ? <JsonLd id='ld-contact-faq' data={faqSchema} /> : null}

      <ContactContent locale={locale} cities={cities} />
    </div>
  );
}
