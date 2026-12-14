import { SITE_URL } from '@/config/env';
import {
  PRIMARY_SUPPORT_EMAIL,
  SITE_NAME,
  SUPPORT_CHANNELS,
  SUPPORT_EMAILS,
  SUPPORT_TEL_E164
} from '@/config/site';
import { absoluteLocaleUrl, absoluteSiteUrl } from '@/lib/seo/metadata';
import type { BreadcrumbItem, FaqEntry, JsonLdObject } from '@/types/pages';

export function organizationJsonLd(description: string): JsonLdObject {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteSiteUrl('/favicon.ico'),
    description,
    email: PRIMARY_SUPPORT_EMAIL,
    telephone: SUPPORT_TEL_E164,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Timergara',
      addressRegion: 'Khyber Pakhtunkhwa',
      postalCode: '18300',
      addressCountry: 'PK'
    },
    knowsLanguage: ['en', 'ur', 'ps'],
    contactPoint: SUPPORT_CHANNELS.map((channel, index) => ({
      '@type': 'ContactPoint',
      telephone: channel.telUrl.replace('tel:', ''),
      email: SUPPORT_EMAILS[index] ?? PRIMARY_SUPPORT_EMAIL,
      contactType: 'customer support',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu', 'Pashto']
    })),
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Lower Dir' },
      { '@type': 'AdministrativeArea', name: 'Khyber Pakhtunkhwa' }
    ]
  };
}

export function breadcrumbJsonLd(locale: string, items: BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteLocaleUrl(locale, item.path)
    }))
  };
}

export function webPageJsonLd(
  locale: string,
  name: string,
  description: string,
  path: string,
  pageType: 'WebPage' | 'AboutPage' | 'ContactPage' = 'WebPage'
): JsonLdObject {
  const url = absoluteLocaleUrl(locale, path);
  return {
    '@context': 'https://schema.org',
    '@type': pageType,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: { '@id': `${SITE_URL}/#organization` }
  };
}

export function faqPageJsonLd(entries: FaqEntry[]): JsonLdObject | null {
  if (entries.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer
      }
    }))
  };
}
