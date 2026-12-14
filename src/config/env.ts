export const env = {
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3011',
  NEXT_PUBLIC_ADMIN_URL: process.env.NEXT_PUBLIC_ADMIN_URL ?? 'http://localhost:3012',
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.dirfood.pk',
  NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'jawadprogrammer@gmail.com',
  NEXT_PUBLIC_CONTACT_MAP_URL: process.env.NEXT_PUBLIC_CONTACT_MAP_URL ?? ''
} as const;

export const API_BASE_URL = env.NEXT_PUBLIC_API_URL;
export const ADMIN_URL = env.NEXT_PUBLIC_ADMIN_URL;
export const SITE_URL = env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '');
export const WHATSAPP_BASE_URL = 'https://wa.me';
