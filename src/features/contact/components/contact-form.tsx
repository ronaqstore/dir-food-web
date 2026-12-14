'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SearchablePaginatedSelect } from '@/components/common/searchable-paginated-select';
import {
  IconBrandWhatsapp,
  IconCheck,
  IconCircleCheck,
  IconCopy,
  IconExternalLink,
  IconMail,
  IconMapPin,
  IconShieldCheck
} from '@/components/icons';
import {
  buildSupportMailtoUrl,
  buildSupportWhatsAppUrl,
  SUPPORT_CHANNELS,
  SUPPORT_EMAILS
} from '@/config/site';
import { directoryService } from '@/features/directory/api/directory.service';
import { useRemoteSelect } from '@/hooks/use-remote-select';
import { isExactPkMobile, normalizePhone } from '@/lib/phone';
import { cn } from '@/lib/utils';
import type {
  ContactFormErrors,
  ContactFormProps,
  ContactSelectTopicDetail,
  ContactTopicCode,
  RemoteSelectFetchParams,
  RemoteSelectPageResult,
  SearchableSelectOptionItem
} from '@/types/pages';

const VALID_TOPICS: readonly ContactTopicCode[] = [
  'orderHelp',
  'deliveryArea',
  'listRestaurant',
  'wrongMenu',
  'noReply',
  'partnership',
  'other'
];

export function ContactForm({ cities }: ContactFormProps) {
  const t = useTranslations('contactPage');
  const tc = useTranslations('common');
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(cities[0] ?? '');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [composedText, setComposedText] = useState<string | null>(null);
  const [composedSubject, setComposedSubject] = useState('');
  const [copied, setCopied] = useState(false);

  const topicLabels: Record<ContactTopicCode, string> = {
    orderHelp: t('form.topics.orderHelp'),
    deliveryArea: t('form.topics.deliveryArea'),
    listRestaurant: t('form.topics.listRestaurant'),
    wrongMenu: t('form.topics.wrongMenu'),
    noReply: t('form.topics.noReply'),
    partnership: t('form.topics.partnership'),
    other: t('form.topics.other')
  };

  const fallbackCityOptions: SearchableSelectOptionItem[] = useMemo(
    () => cities.map((c) => ({ value: c, label: c })),
    [cities]
  );

  const fetchCitiesPage = useCallback(
    async ({ page, limit, q }: RemoteSelectFetchParams): Promise<RemoteSelectPageResult> => {
      const res = await directoryService.getCitiesPage({ page, limit, q });
      return {
        options: res.data.map((c) => ({ value: c.name, label: c.name })),
        total: res.meta.total,
        hasMore: res.meta.hasMore
      };
    },
    []
  );

  const citiesRemote = useRemoteSelect({
    fetchPage: fetchCitiesPage,
    fallbackOptions: fallbackCityOptions,
    pageSize: 20
  });

  const topicOptions: SearchableSelectOptionItem[] = useMemo(
    () =>
      VALID_TOPICS.map((code) => ({
        value: code,
        label: t(`form.topics.${code}`)
      })),
    [t]
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTopic = params.get('topic')?.trim() ?? '';
    if (VALID_TOPICS.includes(paramTopic as ContactTopicCode)) {
      setTopic(paramTopic);
    }

    function onSelectTopic(event: Event) {
      const custom = event as CustomEvent<ContactSelectTopicDetail>;
      const next = custom.detail?.topic?.trim() ?? '';
      if (next) {
        setTopic(next);
        setErrors((prev) => ({ ...prev, topic: undefined }));
        setComposedText(null);
        setTimeout(() => {
          messageRef.current?.focus();
        }, 220);
      }
    }

    window.addEventListener('contact-select-topic', onSelectTopic);
    return () => window.removeEventListener('contact-select-topic', onSelectTopic);
  }, []);

  function getTopicLabel(code: string): string {
    return VALID_TOPICS.includes(code as ContactTopicCode)
      ? topicLabels[code as ContactTopicCode]
      : code;
  }

  function handleNameChange(value: string) {
    setName(value);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  }

  function handlePhoneChange(value: string) {
    setPhone(value);
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
  }

  function handleCityChange(value: string) {
    setCity(value);
    if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
  }

  function handleTopicChange(value: string) {
    setTopic(value);
    if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
  }

  function handleMessageChange(value: string) {
    setMessage(value);
    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
  }

  function validateAll(): ContactFormErrors {
    const next: ContactFormErrors = {};
    const normalized = normalizePhone(phone);
    if (name.trim().length < 2) next.name = t('form.errorName');
    if (!isExactPkMobile(normalized)) next.phone = t('form.errorPhone');
    if (city.trim().length < 2) next.city = t('form.errorCity');
    if (!topic.trim()) next.topic = t('form.errorTopic');
    if (message.trim().length < 10) next.message = t('form.errorMessage');
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateAll();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanPhone = normalizePhone(phone);
    const selectedTopicLabel = getTopicLabel(topic.trim());
    const formatted = [
      t('whatsappInquiryHeader'),
      `${t('form.nameLabel')}: ${name.trim()}`,
      `${t('form.phoneLabel')}: ${cleanPhone}`,
      `${t('form.cityLabel')}: ${city.trim()}`,
      `${t('form.topicLabel')}: ${selectedTopicLabel}`,
      '',
      message.trim()
    ].join('\n');

    setComposedText(formatted);
    setComposedSubject(`${selectedTopicLabel} — ${name.trim()}`);
    setCopied(false);

    if (typeof window !== 'undefined') {
      const whatsappHref = buildSupportWhatsAppUrl(formatted, 0);
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleCopy() {
    if (!composedText || typeof navigator === 'undefined') return;
    try {
      await navigator.clipboard.writeText(composedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const controlClass =
    'h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  return (
    <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12'>
      <div className='space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start'>
        <div className='space-y-2'>
          <p className='text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400'>
            {t('formEyebrow')}
          </p>
          <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
            {t('formHeading')}
          </h2>
          <p className='text-sm leading-relaxed text-muted-foreground sm:text-base'>
            {t('formSubtitle')}
          </p>
        </div>

        <div className='space-y-3 rounded-2xl border border-border/80 bg-card p-5'>
          <h3 className='text-sm font-bold text-foreground'>{t('whatHappensNextTitle')}</h3>
          <ul className='space-y-2.5 text-sm text-muted-foreground'>
            <li className='flex items-start gap-2.5'>
              <IconCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
              <span>{t('nextSteps.s1')}</span>
            </li>
            <li className='flex items-start gap-2.5'>
              <IconCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
              <span>{t('nextSteps.s2')}</span>
            </li>
          </ul>
          <div className='flex items-start gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground'>
            <IconShieldCheck className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
            <span>{t('form.privacyNote')}</span>
          </div>
        </div>
      </div>

      <div className='lg:col-span-7'>
        <div className='rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7'>
          {composedText ? (
            <div className='space-y-5 py-2' aria-live='polite'>
              <div className='flex items-start gap-3'>
                <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'>
                  <IconCircleCheck className='h-6 w-6' />
                </div>
                <div className='space-y-1'>
                  <h3 className='text-lg font-bold text-foreground'>{t('form.successTitle')}</h3>
                  <p className='text-sm text-muted-foreground'>{t('form.successBody')}</p>
                </div>
              </div>

              <pre className='whitespace-pre-wrap rounded-xl border border-border bg-muted/40 p-4 font-sans text-xs sm:text-sm leading-relaxed text-foreground'>
                {composedText}
              </pre>

              <div className='flex flex-wrap gap-2.5'>
                {SUPPORT_CHANNELS.map((channel, index) => (
                  <a
                    key={channel.phone}
                    href={buildSupportWhatsAppUrl(composedText, index)}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={cn(
                      'inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-semibold transition-colors',
                      index === 0
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-400'
                    )}
                  >
                    <IconBrandWhatsapp className='h-4 w-4' />
                    <span dir='ltr'>{channel.display}</span>
                    <IconExternalLink className='h-3.5 w-3.5 opacity-75' />
                  </a>
                ))}

                {SUPPORT_EMAILS.map((email, index) => (
                  <a
                    key={email}
                    href={buildSupportMailtoUrl(composedSubject, composedText, index)}
                    aria-label={`${t('emailButton')}: ${email}`}
                    className='inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-muted'
                  >
                    <IconMail className='h-4 w-4 text-primary' />
                    <span dir='ltr'>{email}</span>
                  </a>
                ))}

                <button
                  type='button'
                  onClick={handleCopy}
                  className='inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-muted cursor-pointer'
                >
                  <IconCopy className='h-4 w-4' />
                  <span>{copied ? t('form.copied') : t('form.copyMessage')}</span>
                </button>
              </div>

              <div className='border-t border-border/60 pt-4'>
                <button
                  type='button'
                  onClick={() => setComposedText(null)}
                  className='inline-flex h-9 items-center justify-center rounded-lg px-3 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer'
                >
                  {t('form.sendAnother')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className='space-y-4'>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div className='space-y-1.5'>
                  <label htmlFor='contact-name' className='block text-sm font-semibold text-foreground'>
                    {t('form.nameLabel')} <span className='text-destructive'>*</span>
                  </label>
                  <input
                    id='contact-name'
                    name='name'
                    type='text'
                    required
                    autoComplete='name'
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder={t('form.namePlaceholder')}
                    aria-invalid={Boolean(errors.name)}
                    className={cn(controlClass, errors.name && 'border-destructive')}
                  />
                  {errors.name ? <p className='text-xs text-destructive'>{errors.name}</p> : null}
                </div>

                <div className='space-y-1.5'>
                  <label htmlFor='contact-phone' className='block text-sm font-semibold text-foreground'>
                    {t('form.phoneLabel')} <span className='text-destructive'>*</span>
                  </label>
                  <input
                    id='contact-phone'
                    name='phone'
                    type='tel'
                    dir='ltr'
                    inputMode='tel'
                    required
                    autoComplete='tel'
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder={t('form.phonePlaceholder')}
                    aria-invalid={Boolean(errors.phone)}
                    className={cn(controlClass, errors.phone && 'border-destructive')}
                  />
                  {errors.phone ? <p className='text-xs text-destructive'>{errors.phone}</p> : null}
                </div>
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div className='space-y-1.5'>
                  <label htmlFor='contact-city' className='block text-sm font-semibold text-foreground'>
                    {t('form.cityLabel')} <span className='text-destructive'>*</span>
                  </label>
                  <SearchablePaginatedSelect
                    id='contact-city'
                    mode='popover'
                    leadingIcon={<IconMapPin className='h-4 w-4 shrink-0 text-primary' />}
                    value={city}
                    displayValue={city}
                    placeholder={t('form.cityPlaceholder')}
                    searchPlaceholder={tc('searchPlaceholder')}
                    emptyText={tc('noResults')}
                    loadMoreLabel={tc('loadMore')}
                    loadingLabel={tc('loadingMore')}
                    showingOfText={tc('showingOf', {
                      count: citiesRemote.options.length,
                      total: citiesRemote.total
                    })}
                    allLoadedLabel={tc('allLoaded')}
                    options={citiesRemote.options}
                    search={citiesRemote.search}
                    onSearchChange={citiesRemote.setSearch}
                    onLoadMore={citiesRemote.loadMore}
                    hasMoreRemote={citiesRemote.hasMore}
                    isLoading={citiesRemote.isLoading}
                    totalRemote={citiesRemote.total}
                    pageSize={20}
                    error={errors.city}
                    onSelect={handleCityChange}
                  />
                  {errors.city ? <p className='text-xs text-destructive'>{errors.city}</p> : null}
                </div>

                <div className='space-y-1.5'>
                  <label htmlFor='contact-topic' className='block text-sm font-semibold text-foreground'>
                    {t('form.topicLabel')} <span className='text-destructive'>*</span>
                  </label>
                  <SearchablePaginatedSelect
                    id='contact-topic'
                    mode='popover'
                    value={topic}
                    displayValue={topic ? getTopicLabel(topic) : ''}
                    placeholder={t('form.topicPlaceholder')}
                    searchPlaceholder={tc('searchPlaceholder')}
                    emptyText={tc('noResults')}
                    loadMoreLabel={tc('loadMore')}
                    loadingLabel={tc('loadingMore')}
                    showingOfText={tc('showingOf', {
                      count: topicOptions.length,
                      total: topicOptions.length
                    })}
                    allLoadedLabel={tc('allLoaded')}
                    options={topicOptions}
                    pageSize={20}
                    error={errors.topic}
                    onSelect={handleTopicChange}
                  />
                  {errors.topic ? <p className='text-xs text-destructive'>{errors.topic}</p> : null}
                </div>
              </div>

              <div className='space-y-1.5'>
                <div className='flex items-center justify-between gap-2'>
                  <label htmlFor='contact-message' className='block text-sm font-semibold text-foreground'>
                    {t('form.messageLabel')} <span className='text-destructive'>*</span>
                  </label>
                  <span className='text-xs text-muted-foreground'>
                    {t('form.charCount', { count: message.trim().length })}
                  </span>
                </div>
                <textarea
                  ref={messageRef}
                  id='contact-message'
                  name='message'
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  placeholder={t('form.messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                  className={cn(
                    'min-h-28 w-full rounded-xl border border-border bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    errors.message && 'border-destructive'
                  )}
                />
                {errors.message ? (
                  <p className='text-xs text-destructive'>{errors.message}</p>
                ) : null}
              </div>

              <button
                type='submit'
                className='inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 sm:w-auto cursor-pointer'
              >
                <IconBrandWhatsapp className='h-4 w-4' />
                <span>{t('form.submitButton')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
