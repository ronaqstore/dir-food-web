import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import type { PageHeroBannerProps } from '@/types/pages';

export function PageHeroBanner({
  breadcrumbs,
  badge,
  badgeIcon,
  title,
  subtitle,
  metaText,
  metaDateTime,
  children
}: PageHeroBannerProps) {
  return (
    <section className='relative overflow-hidden border-b border-border/60 bg-gradient-to-br from-primary/8 via-background to-accent/15 py-8 sm:py-12'>
      <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-4'>
        <Breadcrumbs items={breadcrumbs} />
        <div className='max-w-3xl space-y-3'>
          <span className='inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400'>
            {badgeIcon}
            <span>{badge}</span>
          </span>
          <h1 className='text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.625rem]'>
            {title}
          </h1>
          {metaText ? (
            <p className='text-sm text-muted-foreground'>
              {metaDateTime ? (
                <time dateTime={metaDateTime} className='font-medium text-foreground'>
                  {metaText}
                </time>
              ) : (
                metaText
              )}
            </p>
          ) : null}
          <p className='text-base leading-relaxed text-muted-foreground sm:text-lg'>
            {subtitle}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
