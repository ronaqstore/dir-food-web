import { Link } from '@/i18n/navigation';
import { IconArrowRight, IconCheck, IconShieldCheck } from '@/components/icons';
import { PageHeroBanner } from '@/components/common/page-hero-banner';
import { EFFECTIVE_LEGAL_DATE } from '@/config/site';
import type { LegalPageViewProps } from '@/types/pages';

export function LegalPageView({
  breadcrumbs,
  eyebrow,
  title,
  effectiveDateLabel,
  effectiveDateValue,
  tocLabel,
  intro,
  sections,
  highlights,
  note,
  crossLinks
}: LegalPageViewProps) {
  return (
    <div className='w-full'>
      <PageHeroBanner
        breadcrumbs={breadcrumbs}
        badge={eyebrow}
        badgeIcon={<IconShieldCheck className='h-3.5 w-3.5 shrink-0' />}
        title={title}
        subtitle={intro}
        metaText={`${effectiveDateLabel}: ${effectiveDateValue}`}
        metaDateTime={EFFECTIVE_LEGAL_DATE}
      >
        {highlights.length > 0 ? (
          <div className='flex flex-wrap gap-2.5 pt-2'>
            {highlights.map((highlight) => (
              <span
                key={highlight}
                className='inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs'
              >
                <IconCheck className='h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400' />
                <span>{highlight}</span>
              </span>
            ))}
          </div>
        ) : null}
      </PageHeroBanner>

      <section className='bg-background py-12 lg:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 gap-10 lg:grid-cols-12'>
            <aside className='lg:col-span-4'>
              <nav
                aria-label={tocLabel}
                className='rounded-2xl border border-border/80 bg-card p-5 shadow-xs lg:sticky lg:top-24'
              >
                <p className='mb-3 text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400'>
                  {tocLabel}
                </p>
                <ol className='space-y-2.5 text-sm'>
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className='flex items-baseline gap-2.5 rounded-lg px-2 py-1 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground'
                      >
                        <span className='font-mono text-xs text-emerald-600/80 dark:text-emerald-400/80'>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className='space-y-8 lg:col-span-8'>
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className='scroll-mt-24 space-y-3 rounded-2xl border border-border/70 bg-card/50 p-6 sm:p-7'
                >
                  <div className='flex items-baseline gap-3'>
                    <span className='font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400'>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className='text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                      {section.heading}
                    </h2>
                  </div>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className='text-sm sm:text-base leading-relaxed text-muted-foreground'>
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className='space-y-2 pt-1 text-sm sm:text-base leading-relaxed text-muted-foreground'>
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className='flex items-start gap-2.5'>
                          <IconCheck className='mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <div className='rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 text-sm leading-relaxed text-muted-foreground'>
                {note}
              </div>

              <div className='flex flex-wrap items-center gap-5 border-t border-border/70 pt-6 text-sm font-semibold'>
                {crossLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className='inline-flex items-center gap-1.5 text-emerald-700 hover:underline dark:text-emerald-400'
                  >
                    <span>{link.label}</span>
                    <IconArrowRight className='h-4 w-4 rtl:rotate-180' />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
