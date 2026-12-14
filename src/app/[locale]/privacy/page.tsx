import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/json-ld';
import { LegalPageView } from '@/features/legal/components/legal-page-view';
import { buildPrivacySections } from '@/features/legal/lib/legal-data';
import { breadcrumbJsonLd, organizationJsonLd, webPageJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import type { LocalePageProps } from '@/types/pages';

export const revalidate = 3600;

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacyPage' });

  return buildPageMetadata({
    locale,
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/privacy'
  });
}

export default async function PrivacyPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'privacyPage' }),
    getTranslations({ locale, namespace: 'nav' })
  ]);

  const breadcrumbs = [
    { name: tNav('home'), path: '/' },
    { name: t('h1'), path: '/privacy' }
  ];

  return (
    <div className='w-full'>
      <JsonLd
        id='ld-privacy-org'
        data={{ '@context': 'https://schema.org', ...organizationJsonLd(t('metaDescription')) }}
      />
      <JsonLd
        id='ld-privacy-webpage'
        data={webPageJsonLd(locale, t('metaTitle'), t('metaDescription'), '/privacy')}
      />
      <JsonLd id='ld-privacy-breadcrumb' data={breadcrumbJsonLd(locale, breadcrumbs)} />

      <LegalPageView
        breadcrumbs={breadcrumbs}
        eyebrow={t('eyebrow')}
        title={t('h1')}
        effectiveDateLabel={t('effectiveDateLabel')}
        effectiveDateValue={t('effectiveDateValue')}
        tocLabel={t('tocLabel')}
        intro={t('intro')}
        sections={buildPrivacySections(t)}
        highlights={[t('highlights.h1'), t('highlights.h2'), t('highlights.h3')]}
        note={t('note')}
        crossLinks={[
          { label: t('termsLink'), href: '/terms' },
          { label: t('contactLink'), href: '/contact' }
        ]}
      />
    </div>
  );
}
