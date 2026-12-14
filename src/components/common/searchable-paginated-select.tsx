'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  IconCheck,
  IconChevronDown,
  IconChevronsDown,
  IconLoader2,
  IconSearch,
  IconX
} from '@/components/icons';
import { cn } from '@/lib/utils';
import type { SearchablePaginatedSelectProps, SearchableSelectOptionItem } from '@/types/pages';

export function SearchablePaginatedSelect({
  id,
  value,
  displayValue,
  placeholder,
  searchPlaceholder,
  emptyText,
  loadMoreLabel,
  loadingLabel,
  showingOfText,
  allLoadedLabel,
  options,
  allOption,
  mode = 'popover',
  leadingIcon,
  error,
  disabled = false,
  allowClear = false,
  clearLabel,
  pageSize = 20,
  search: controlledSearch,
  onSearchChange,
  onLoadMore,
  hasMoreRemote = false,
  isLoading = false,
  totalRemote,
  open: controlledOpen,
  onOpenChange,
  onSelect
}: SearchablePaginatedSelectProps) {
  const tc = useTranslations('common');
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(pageSize);

  const open = controlledOpen ?? internalOpen;
  const isRemoteMode = Boolean(onSearchChange);
  const search = isRemoteMode ? (controlledSearch ?? '') : internalSearch;

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const onSearchChangeRef = useRef(onSearchChange);
  const onOpenChangeRef = useRef(onOpenChange);
  const controlledOpenRef = useRef(controlledOpen);

  useEffect(() => {
    onSearchChangeRef.current = onSearchChange;
    onOpenChangeRef.current = onOpenChange;
    controlledOpenRef.current = controlledOpen;
  }, [onSearchChange, onOpenChange, controlledOpen]);

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  const updateSearch = (nextSearch: string) => {
    if (isRemoteMode) {
      onSearchChange?.(nextSearch);
    } else {
      setInternalSearch(nextSearch);
    }
    setVisibleLimit(pageSize);
  };

  useEffect(() => {
    if (!open) return;

    const focusTimer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);

    const resetAndClose = () => {
      if (controlledOpenRef.current === undefined) {
        setInternalOpen(false);
      }
      onOpenChangeRef.current?.(false);
      if (isRemoteMode) {
        onSearchChangeRef.current?.('');
      } else {
        setInternalSearch('');
      }
      setVisibleLimit(pageSize);
    };

    const handleOutside = (e: MouseEvent) => {
      if (
        mode === 'popover' &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        resetAndClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        resetAndClose();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape, true);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape, true);
    };
  }, [open, mode, isRemoteMode, pageSize]);

  const filteredOptions = useMemo(() => {
    if (isRemoteMode || !search.trim()) return options;
    const q = search.trim().toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.sublabel ? opt.sublabel.toLowerCase().includes(q) : false)
    );
  }, [isRemoteMode, options, search]);

  const displayedOptions = useMemo(() => {
    if (isRemoteMode) return filteredOptions;
    return filteredOptions.slice(0, visibleLimit);
  }, [isRemoteMode, filteredOptions, visibleLimit]);

  const hasMoreLocal = !isRemoteMode && visibleLimit < filteredOptions.length;
  const hasMore = isRemoteMode ? hasMoreRemote : hasMoreLocal;
  const effectiveTotal = isRemoteMode ? (totalRemote ?? options.length) : filteredOptions.length;

  const selectedLabel = useMemo(() => {
    if (displayValue) return displayValue;
    if (allOption && value === allOption.value) return allOption.label;
    return options.find((opt) => opt.value === value)?.label ?? '';
  }, [displayValue, allOption, options, value]);

  const handleToggleOpen = () => {
    if (disabled) return;
    const next = !open;
    if (!next) updateSearch('');
    setOpen(next);
  };

  const handleOptionClick = (opt: SearchableSelectOptionItem) => {
    onSelect(opt.value, opt);
    updateSearch('');
    setOpen(false);
  };

  const handleLoadMoreClick = () => {
    if (isLoading) return;
    if (isRemoteMode) {
      onLoadMore?.();
    } else {
      setVisibleLimit((prev) => Math.min(prev + pageSize, filteredOptions.length));
    }
  };

  const handleClearClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect('');
    updateSearch('');
  };

  return (
    <div ref={containerRef} className='relative w-full'>
      <div
        className={cn(
          'flex h-11 w-full items-center justify-between gap-2 rounded-xl border bg-background px-3.5 text-sm transition-colors',
          open
            ? 'border-primary ring-2 ring-primary/20'
            : error
              ? 'border-destructive'
              : 'border-border hover:border-primary/40',
          disabled && 'cursor-not-allowed opacity-60'
        )}
      >
        <button
          id={id}
          type='button'
          disabled={disabled}
          aria-haspopup='menu'
          aria-expanded={open}
          onClick={handleToggleOpen}
          className='flex min-w-0 flex-1 items-center gap-2 text-start cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none'
        >
          {leadingIcon}
          <span
            className={cn(
              'truncate',
              selectedLabel ? 'font-medium text-foreground' : 'text-muted-foreground'
            )}
          >
            {selectedLabel || placeholder}
          </span>
        </button>

        <div className='flex shrink-0 items-center gap-1'>
          {allowClear && value && !disabled ? (
            <button
              type='button'
              onClick={handleClearClick}
              aria-label={clearLabel ?? placeholder}
              className='flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer'
            >
              <IconX className='h-3.5 w-3.5' />
            </button>
          ) : null}
          <button
            type='button'
            disabled={disabled}
            aria-label={placeholder}
            onClick={handleToggleOpen}
            className='flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer'
          >
            <IconChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-200',
                open && 'rotate-180 text-primary'
              )}
            />
          </button>
        </div>
      </div>

      {open ? (
        <div
          className={cn(
            'rounded-xl border border-border bg-card p-2 shadow-lg space-y-2',
            mode === 'popover'
              ? 'absolute inset-s-0 inset-e-0 z-30 mt-1.5'
              : 'relative mt-1.5 w-full'
          )}
        >
          <div className='relative'>
            <IconSearch className='pointer-events-none absolute inset-s-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground' />
            <input
              ref={searchInputRef}
              type='text'
              value={search}
              onChange={(e) => updateSearch(e.target.value)}
              placeholder={searchPlaceholder}
              autoComplete='off'
              suppressHydrationWarning
              className='h-9 w-full rounded-lg border border-border/80 bg-muted/40 ps-8 pe-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-1 focus:ring-primary'
            />
            {search ? (
              <button
                type='button'
                onClick={() => updateSearch('')}
                aria-label={clearLabel ?? searchPlaceholder}
                className='absolute inset-e-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer'
              >
                <IconX className='h-3.5 w-3.5' />
              </button>
            ) : null}
          </div>

          {showingOfText ? (
            <div className='flex items-center justify-between border-b border-border/50 px-1.5 pb-1.5 text-[11px] font-medium text-muted-foreground'>
              <span>{showingOfText}</span>
            </div>
          ) : null}

          <div
            aria-labelledby={id}
            className='max-h-56 overflow-y-auto space-y-0.5 pe-0.5'
          >
            {allOption ? (
              <button
                type='button'
                aria-pressed={value === allOption.value}
                onClick={() => handleOptionClick(allOption)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors text-start cursor-pointer',
                  value === allOption.value
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'text-foreground hover:bg-muted'
                )}
              >
                <span className='truncate font-medium'>{allOption.label}</span>
                {value === allOption.value ? <IconCheck className='h-3.5 w-3.5 shrink-0' /> : null}
              </button>
            ) : null}

            {isLoading && displayedOptions.length === 0 ? (
              <div className='flex items-center justify-center gap-2 py-5 text-xs text-muted-foreground'>
                <IconLoader2 className='h-4 w-4 animate-spin text-primary' />
                <span>{loadingLabel}</span>
              </div>
            ) : displayedOptions.length === 0 ? (
              <p className='py-4 text-center text-xs text-muted-foreground'>{emptyText}</p>
            ) : (
              <>
                {displayedOptions.map((item) => {
                  const isSelected = item.value === value;
                  return (
                    <button
                      key={`${item.value}-${item.label}`}
                      type='button'
                      aria-pressed={isSelected}
                      onClick={() => handleOptionClick(item)}
                      className={cn(
                        'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors text-start cursor-pointer',
                        isSelected
                          ? 'bg-primary/12 font-semibold text-primary'
                          : 'text-foreground hover:bg-muted'
                      )}
                    >
                      <div className='min-w-0 flex-1'>
                        <p className='truncate'>{item.label}</p>
                        {item.sublabel ? (
                          <p className='truncate text-[10px] font-normal text-muted-foreground'>
                            {item.sublabel}
                          </p>
                        ) : null}
                      </div>
                      {isSelected ? <IconCheck className='h-3.5 w-3.5 shrink-0 text-primary' /> : null}
                    </button>
                  );
                })}
              </>
            )}
          </div>

          {hasMore ? (
            <div className='flex items-center justify-between gap-2 border-t border-border/60 px-2 pt-2 pb-0.5'>
              <span className='text-[11px] font-medium text-muted-foreground tabular-nums'>
                {tc('showingRatio', {
                  showing: displayedOptions.length,
                  total: effectiveTotal
                })}
              </span>
              <button
                type='button'
                disabled={isLoading}
                onClick={handleLoadMoreClick}
                title={
                  tc('loadNextItems', {
                    count: Math.min(pageSize, Math.max(1, effectiveTotal - displayedOptions.length))
                  }) || loadMoreLabel
                }
                aria-label={
                  tc('loadNextItems', {
                    count: Math.min(pageSize, Math.max(1, effectiveTotal - displayedOptions.length))
                  }) || loadMoreLabel
                }
                className='inline-flex h-8 min-w-16 items-center justify-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-3 text-xs font-semibold text-primary shadow-2xs transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground active:scale-95 disabled:opacity-60 cursor-pointer'
              >
                {isLoading ? (
                  <>
                    <IconLoader2 className='h-4 w-4 animate-spin' />
                    <span className='sr-only'>{loadingLabel}</span>
                  </>
                ) : (
                  <>
                    <IconChevronsDown className='h-4 w-4 shrink-0' />
                    <span className='tabular-nums'>
                      {tc('nextBatch', {
                        count: Math.min(pageSize, Math.max(1, effectiveTotal - displayedOptions.length))
                      })}
                    </span>
                  </>
                )}
              </button>
            </div>
          ) : allLoadedLabel && effectiveTotal > pageSize && !isLoading ? (
            <p className='border-t border-border/50 pt-1.5 text-center text-[10px] text-muted-foreground'>
              {allLoadedLabel}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
