import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DirectoryView } from '@/features/directory/components/directory-view';
import { IconChevronRight } from '@/components/icons';
import type { HomePageProps } from '@/types/pages';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('brand');
  const title = t('name');
  const description = t('tagline');
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website'
    }
  };
}

export default async function HomePage({ params, searchParams }: HomePageProps) {
  const { locale } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  void resolvedSearchParams;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8'>
      <section className='space-y-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-xl sm:text-2xl font-bold tracking-tight text-foreground'>
              {t('directory.featuredTitle')}
            </h1>
            <p className='text-xs text-muted-foreground'>{t('directory.featuredSubtitle')}</p>
          </div>
          <Link
            href='/restaurants'
            className='inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline'
          >
            <span>{t('directory.viewAll')}</span>
            <IconChevronRight className='h-3.5 w-3.5 rtl:rotate-180' />
          </Link>
        </div>

        <DirectoryView />
      </section>
    </div>
  );
}
