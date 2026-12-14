import type { Metadata } from 'next';
import { SITE_URL } from '@/config/env';
import { SITE_NAME } from '@/config/site';
import type { BuildMetadataInput } from '@/types/pages';

const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  ur: 'ur_PK',
  ps: 'ps_AF'
};

export function absoluteSiteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized === '/' ? '' : normalized}`;
}

export function absoluteLocaleUrl(locale: string, path = '/'): string {
  const cleanPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}/${locale}${cleanPath}`;
}

export function buildPageMetadata({
  locale,
  title,
  description,
  path
}: BuildMetadataInput): Metadata {
  const canonical = absoluteLocaleUrl(locale, path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
      languages: {
        en: absoluteLocaleUrl('en', path),
        ur: absoluteLocaleUrl('ur', path),
        ps: absoluteLocaleUrl('ps', path),
        'x-default': absoluteLocaleUrl('en', path)
      }
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: 'website',
      locale: OG_LOCALES[locale] ?? 'en_US'
    }
  };
}
