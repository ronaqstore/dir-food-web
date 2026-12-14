import { env, WHATSAPP_BASE_URL } from '@/config/env';
import { PUBLIC_ADMIN_CONTACTS } from '@/lib/phone';
import type { SupportChannel } from '@/types/pages';

export const SITE_NAME = 'Dir Food';
export const EFFECTIVE_LEGAL_DATE = '2026-12-14';
export const SUPPORT_MAP_URL = env.NEXT_PUBLIC_CONTACT_MAP_URL.trim();

const DEFAULT_SUPPORT_EMAILS = [
  'jawadprogrammer@gmail.com',
  'usmanbscs18@gmail.com'
] as const;

const extraContactEmail = env.NEXT_PUBLIC_CONTACT_EMAIL.trim();
export const SUPPORT_EMAILS: readonly string[] = Array.from(
  new Set([
    ...DEFAULT_SUPPORT_EMAILS,
    ...(extraContactEmail ? [extraContactEmail] : [])
  ])
);
export const PRIMARY_SUPPORT_EMAIL = SUPPORT_EMAILS[0] ?? 'jawadprogrammer@gmail.com';
export const SUPPORT_TEL_E164 = '+92 302 9825213';

export const SUPPORT_CHANNELS: readonly SupportChannel[] = PUBLIC_ADMIN_CONTACTS.map((contact) => {
  const intlDigits = `92${contact.phone.replace(/^0/, '')}`;
  return {
    phone: contact.phone,
    display: contact.display,
    whatsappUrl: `${WHATSAPP_BASE_URL}/${intlDigits}`,
    telUrl: `tel:+${intlDigits}`
  };
});

export function buildSupportWhatsAppUrl(message = '', channelIndex = 0): string {
  const channel = SUPPORT_CHANNELS[channelIndex] ?? SUPPORT_CHANNELS[0];
  if (!channel) return '#';
  const query = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : '';
  return `${channel.whatsappUrl}${query}`;
}

export function buildSupportMailtoUrl(subject = '', body = '', emailIndex?: number): string {
  const target =
    typeof emailIndex === 'number'
      ? (SUPPORT_EMAILS[emailIndex] ?? PRIMARY_SUPPORT_EMAIL)
      : SUPPORT_EMAILS.join(',');
  const params = new URLSearchParams();
  if (subject.trim()) params.set('subject', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  const qs = params.toString();
  return `mailto:${target}${qs ? `?${qs}` : ''}`;
}
