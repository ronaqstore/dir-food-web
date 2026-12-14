import { getTranslations } from 'next-intl/server';
import { PageHeroBanner } from '@/components/common/page-hero-banner';
import { IconHelpCircle } from '@/components/icons';
import { buildFaqGroups } from '@/features/faq/lib/faq-data';
import { FaqDirectoryFilter } from './faq-directory-filter';
import type { FaqPageViewProps } from '@/types/pages';

export async function FaqPageView({ locale, breadcrumbs }: FaqPageViewProps) {
  const t = await getTranslations({ locale, namespace: 'faqPage' });
  const groups = buildFaqGroups(t);

  return (
    <div className='w-full'>
      <PageHeroBanner
        breadcrumbs={breadcrumbs}
        badge={t('eyebrow')}
        badgeIcon={<IconHelpCircle className='h-3.5 w-3.5 shrink-0' />}
        title={t('h1')}
        subtitle={t('intro')}
      />

      <section className='bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <FaqDirectoryFilter groups={groups} />
        </div>
      </section>
    </div>
  );
}
