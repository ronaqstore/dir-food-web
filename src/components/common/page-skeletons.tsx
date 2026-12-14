import { Skeleton } from '@/components/ui/skeleton';
import type { LegalPageSkeletonProps } from '@/types/pages';

export function AboutPageSkeleton() {
  return (
    <div className='w-full'>
      <section className='border-b border-border/60 bg-background py-10 sm:py-16'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12'>
            <div className='space-y-4 lg:col-span-8'>
              <Skeleton className='h-4 w-36' />
              <Skeleton className='h-6 w-48 rounded-full' />
              <Skeleton className='h-11 w-80 max-w-full rounded-xl' />
              <Skeleton className='h-5 w-full max-w-2xl' />
              <div className='flex gap-3 pt-2'>
                <Skeleton className='h-11 w-40 rounded-xl' />
                <Skeleton className='h-11 w-36 rounded-xl' />
              </div>
            </div>
            <div className='hidden lg:col-span-4 lg:flex lg:justify-end'>
              <Skeleton className='h-48 w-64 rounded-2xl' />
            </div>
          </div>
        </div>
      </section>
      <section className='border-b border-border/60 bg-card/50 py-8'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-6 lg:grid-cols-4'>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className='space-y-2'>
              <Skeleton className='h-3.5 w-24' />
              <Skeleton className='h-6 w-32' />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ContactPageSkeleton() {
  return (
    <div className='w-full'>
      <section className='border-b border-border/60 bg-muted/35 py-10'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-4'>
          <Skeleton className='h-4 w-44' />
          <Skeleton className='h-6 w-40 rounded-full' />
          <Skeleton className='h-10 w-72 max-w-full' />
          <Skeleton className='h-5 w-full max-w-2xl' />
        </div>
      </section>
      <section className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} className='h-44 w-full rounded-2xl' />
        ))}
      </section>
    </div>
  );
}

export function LegalPageSkeleton({ sectionsCount = 5 }: LegalPageSkeletonProps) {
  return (
    <div className='w-full'>
      <section className='border-b border-border/60 bg-muted/35 py-10'>
        <div className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-4'>
          <Skeleton className='h-4 w-44' />
          <Skeleton className='h-6 w-24 rounded-full' />
          <Skeleton className='h-10 w-64 max-w-full' />
          <Skeleton className='h-4 w-40' />
          <Skeleton className='h-5 w-full max-w-2xl' />
        </div>
      </section>
      <section className='mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 gap-10 lg:grid-cols-12'>
        <div className='lg:col-span-4'>
          <Skeleton className='h-64 w-full rounded-2xl' />
        </div>
        <div className='space-y-6 lg:col-span-8'>
          {Array.from({ length: sectionsCount }).map((_, idx) => (
            <div key={idx} className='space-y-3 border-b border-border/50 pb-6'>
              <Skeleton className='h-7 w-52' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-5/6' />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
