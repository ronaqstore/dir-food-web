'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { AboutHowItWorksStepperProps } from '@/types/pages';

export function AboutHowItWorksStepper({
  buyersLabel,
  ownersLabel,
  buyerSteps,
  ownerSteps
}: AboutHowItWorksStepperProps) {
  const [activeTrack, setActiveTrack] = useState<'buyers' | 'owners'>('buyers');
  const steps = activeTrack === 'buyers' ? buyerSteps : ownerSteps;

  return (
    <div className='space-y-8'>
      <div
        role='tablist'
        aria-label={`${buyersLabel} / ${ownersLabel}`}
        className='inline-flex max-w-full flex-wrap rounded-xl border border-border bg-card p-1 shadow-xs'
      >
        <button
          type='button'
          role='tab'
          id='about-tab-buyers'
          aria-selected={activeTrack === 'buyers'}
          aria-controls='about-panel-steps'
          onClick={() => setActiveTrack('buyers')}
          className={cn(
            'min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
            activeTrack === 'buyers'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {buyersLabel}
        </button>
        <button
          type='button'
          role='tab'
          id='about-tab-owners'
          aria-selected={activeTrack === 'owners'}
          aria-controls='about-panel-steps'
          onClick={() => setActiveTrack('owners')}
          className={cn(
            'min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
            activeTrack === 'owners'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {ownersLabel}
        </button>
      </div>

      <div
        id='about-panel-steps'
        role='tabpanel'
        aria-labelledby={activeTrack === 'buyers' ? 'about-tab-buyers' : 'about-tab-owners'}
      >
        <ol className='relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
          {steps.map((step, index) => (
            <li
              key={step.id}
              className='relative flex flex-col gap-3 rounded-2xl border border-border/80 bg-card p-5 shadow-xs'
            >
              <div className='flex items-center justify-between gap-2'>
                <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-xs'>
                  {index + 1}
                </span>
                <span className='font-mono text-xs font-semibold text-muted-foreground'>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className='space-y-1.5'>
                <h3 className='text-base font-bold text-foreground'>{step.title}</h3>
                <p className='text-sm leading-relaxed text-muted-foreground'>
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
