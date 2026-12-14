'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { SearchablePaginatedSelect } from '@/components/common/searchable-paginated-select';
import { IconCheck, IconLoader2, IconMapPin, IconX } from '@/components/icons';
import { useRemoteSelect } from '@/hooks/use-remote-select';
import type { RemoteSelectFetchParams, RemoteSelectPageResult } from '@/types/pages';
import { directoryService } from '../api/directory.service';
import type { PublicArea, PublicCity } from '../api/types';
import { useArea } from '../context/area-context';

const ALL_AREA_VALUE = '__all__';

export function AreaModal() {
  const t = useTranslations();
  const {
    selectedCity,
    setSelectedCity,
    selectedArea,
    setSelectedArea,
    isAreaModalOpen,
    closeAreaModal
  } = useArea();

  const [activeCity, setActiveCity] = React.useState<PublicCity | null>(null);
  const [activeArea, setActiveArea] = React.useState<PublicArea | null>(null);
  const [isDistrictOpen, setIsDistrictOpen] = React.useState(false);
  const [isAreaOpen, setIsAreaOpen] = React.useState(false);

  const citiesMapRef = React.useRef<Map<string, PublicCity>>(new Map());
  const areasMapRef = React.useRef<Map<string, PublicArea>>(new Map());

  const fetchCitiesPage = React.useCallback(
    async ({ page, limit, q }: RemoteSelectFetchParams): Promise<RemoteSelectPageResult> => {
      const res = await directoryService.getCitiesPage({ page, limit, q });
      for (const item of res.data) {
        citiesMapRef.current.set(item.id, item);
      }
      return {
        options: res.data.map((c) => ({ value: c.id, label: c.name })),
        total: res.meta.total,
        hasMore: res.meta.hasMore
      };
    },
    []
  );

  const citiesRemote = useRemoteSelect({
    fetchPage: fetchCitiesPage,
    pageSize: 20,
    enabled: isAreaModalOpen
  });

  const activeCityId = activeCity?.id ?? '';

  const fetchAreasPage = React.useCallback(
    async ({ page, limit, q }: RemoteSelectFetchParams): Promise<RemoteSelectPageResult> => {
      if (!activeCityId) {
        return { options: [], total: 0, hasMore: false };
      }
      const res = await directoryService.getAreasPage({
        cityId: activeCityId,
        page,
        limit,
        q
      });
      for (const item of res.data) {
        areasMapRef.current.set(item.id, item);
      }
      return {
        options: res.data.map((a) => ({ value: a.id, label: a.name })),
        total: res.meta.total,
        hasMore: res.meta.hasMore
      };
    },
    [activeCityId]
  );

  const areasRemote = useRemoteSelect({
    fetchPage: fetchAreasPage,
    pageSize: 20,
    enabled: isAreaModalOpen && Boolean(activeCityId),
    resetKey: activeCityId
  });

  React.useEffect(() => {
    if (!isAreaModalOpen) return;
    if (selectedCity) {
      citiesMapRef.current.set(selectedCity.id, selectedCity);
    }
    if (selectedArea) {
      areasMapRef.current.set(selectedArea.id, selectedArea);
    }
    const cachedCities = citiesMapRef.current;
    const firstCached = selectedCity
      ? selectedCity
      : cachedCities.size > 0
        ? (cachedCities.values().next().value ?? null)
        : null;
    setActiveCity(firstCached);
    setActiveArea(selectedArea);
    setIsDistrictOpen(false);
    setIsAreaOpen(false);
  }, [isAreaModalOpen, selectedCity, selectedArea]);

  React.useEffect(() => {
    if (!isAreaModalOpen || activeCity || citiesRemote.options.length === 0) return;
    const firstCity = citiesMapRef.current.get(citiesRemote.options[0].value) ?? null;
    if (firstCity) {
      setActiveCity(firstCity);
    }
  }, [isAreaModalOpen, activeCity, citiesRemote.options]);

  React.useEffect(() => {
    if (!isAreaModalOpen || typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isDistrictOpen) {
          setIsDistrictOpen(false);
        } else if (isAreaOpen) {
          setIsAreaOpen(false);
        } else {
          closeAreaModal();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAreaModalOpen, isDistrictOpen, isAreaOpen, closeAreaModal]);

  const handleDistrictOpenChange = (open: boolean) => {
    setIsDistrictOpen(open);
    if (open) setIsAreaOpen(false);
  };

  const handleAreaOpenChange = (open: boolean) => {
    setIsAreaOpen(open);
    if (open) setIsDistrictOpen(false);
  };

  const handleSelectDistrict = (cityId: string) => {
    const city = citiesMapRef.current.get(cityId) ?? null;
    if (city) {
      setActiveCity(city);
      setActiveArea(null);
    }
    setIsDistrictOpen(false);
  };

  const handleSelectArea = (areaId: string) => {
    if (!areaId || areaId === ALL_AREA_VALUE) {
      setActiveArea(null);
    } else {
      setActiveArea(areasMapRef.current.get(areaId) ?? null);
    }
    setIsAreaOpen(false);
  };

  const handleConfirm = () => {
    if (activeCity) {
      setSelectedCity(activeCity);
    }
    setSelectedArea(activeArea);
    closeAreaModal();
  };

  if (!isAreaModalOpen) return null;

  const allInCityLabel = `${t('directory.all')} ${activeCity?.name ?? ''}`.trim();
  const emptyAreasText = `${t('directory.noAreasIn')} ${activeCity?.name ?? ''} ${t('directory.yet')}`.trim();

  return (
    <div className='fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150'>
      <button
        type='button'
        aria-label={t('common.close')}
        tabIndex={-1}
        onClick={closeAreaModal}
        className='fixed inset-0 bg-black/50 backdrop-blur-xs cursor-pointer border-0 p-0'
      />
      <dialog
        open
        aria-labelledby='area-modal-title'
        className='relative z-10 w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto scrollbar-none rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-xl animate-in zoom-in-95 duration-150 text-card-foreground block m-0'
      >
        <div className='flex items-center justify-between pb-4 border-b border-border'>
          <div className='flex items-center gap-2.5'>
            <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0'>
              <IconMapPin className='h-5 w-5' />
            </div>
            <div>
              <h2 id='area-modal-title' className='text-base font-bold text-foreground'>
                {t('directory.selectAreaTitle')}
              </h2>
              <p className='text-xs text-muted-foreground'>{t('directory.selectAreaDesc')}</p>
            </div>
          </div>
          <button
            type='button'
            onClick={closeAreaModal}
            className='flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer'
            aria-label={t('common.close')}
          >
            <IconX className='h-4 w-4' />
          </button>
        </div>

        <div className='py-4 space-y-4'>
          <div className='space-y-1.5'>
            <div className='flex items-center justify-between'>
              <label
                htmlFor='area-modal-district'
                className='text-xs font-semibold text-foreground flex items-center gap-1.5'
              >
                <span className='flex h-4 w-4 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary'>
                  1
                </span>
                <span>{t('directory.selectDistrict')}</span>
              </label>
              {citiesRemote.total > 0 ? (
                <span className='text-[10px] text-muted-foreground'>
                  {citiesRemote.total} {t('directory.districts')}
                </span>
              ) : null}
            </div>

            <SearchablePaginatedSelect
              id='area-modal-district'
              mode='inline'
              leadingIcon={<IconMapPin className='h-3.5 w-3.5 text-primary shrink-0' />}
              value={activeCity?.id ?? ''}
              displayValue={activeCity?.name ?? ''}
              placeholder={t('directory.selectDistrictPlaceholder')}
              searchPlaceholder={t('directory.searchDistrictPlaceholder')}
              emptyText={t('common.noResults')}
              loadMoreLabel={t('common.loadMore')}
              loadingLabel={t('common.loadingMore')}
              showingOfText={t('common.showingOf', {
                count: citiesRemote.options.length,
                total: citiesRemote.total
              })}
              allLoadedLabel={t('common.allLoaded')}
              options={citiesRemote.options}
              search={citiesRemote.search}
              onSearchChange={citiesRemote.setSearch}
              onLoadMore={citiesRemote.loadMore}
              hasMoreRemote={citiesRemote.hasMore}
              isLoading={citiesRemote.isLoading}
              totalRemote={citiesRemote.total}
              pageSize={20}
              open={isDistrictOpen}
              onOpenChange={handleDistrictOpenChange}
              onSelect={handleSelectDistrict}
            />
          </div>

          <div className='space-y-1.5'>
            <div className='flex items-center justify-between'>
              <label
                htmlFor='area-modal-area'
                className='text-xs font-semibold text-foreground flex items-center gap-1.5'
              >
                <span className='flex h-4 w-4 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary'>
                  2
                </span>
                <span>
                  {t('directory.chooseAreaIn')} {activeCity?.name ?? ''}
                </span>
              </label>
              {activeCity ? (
                <span className='text-[10px] text-primary font-medium'>
                  {areasRemote.isLoading ? (
                    <IconLoader2 className='inline h-3 w-3 animate-spin' />
                  ) : (
                    `${areasRemote.total} ${t('directory.areasLoaded')}`
                  )}
                </span>
              ) : null}
            </div>

            <SearchablePaginatedSelect
              id='area-modal-area'
              mode='inline'
              leadingIcon={<IconMapPin className='h-3.5 w-3.5 text-primary shrink-0' />}
              value={activeArea ? activeArea.id : ALL_AREA_VALUE}
              displayValue={activeArea ? activeArea.name : allInCityLabel}
              placeholder={t('directory.selectAreaPlaceholder')}
              searchPlaceholder={t('directory.searchAreaPlaceholder')}
              emptyText={emptyAreasText}
              loadMoreLabel={t('common.loadMore')}
              loadingLabel={t('common.loadingMore')}
              showingOfText={t('common.showingOf', {
                count: areasRemote.options.length,
                total: areasRemote.total
              })}
              allLoadedLabel={t('common.allLoaded')}
              allOption={{ value: ALL_AREA_VALUE, label: allInCityLabel }}
              options={areasRemote.options}
              search={areasRemote.search}
              onSearchChange={areasRemote.setSearch}
              onLoadMore={areasRemote.loadMore}
              hasMoreRemote={areasRemote.hasMore}
              isLoading={areasRemote.isLoading}
              totalRemote={areasRemote.total}
              pageSize={20}
              disabled={!activeCity}
              open={isAreaOpen}
              onOpenChange={handleAreaOpenChange}
              onSelect={handleSelectArea}
            />
          </div>
        </div>

        <div className='pt-3 border-t border-border flex flex-col gap-2'>
          <div className='flex items-center justify-between text-[11px] text-muted-foreground px-1'>
            <span>{t('directory.deliveringTo')}</span>
            <span className='font-semibold text-foreground truncate max-w-[220px]'>
              {activeCity?.name ?? ''}
              {activeArea ? ` • ${activeArea.name}` : ` • ${t('directory.all')}`}
            </span>
          </div>

          <button
            type='button'
            onClick={handleConfirm}
            className='w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer shadow-xs'
          >
            <IconCheck className='h-4 w-4' />
            <span>{t('directory.confirmSelection')}</span>
          </button>
        </div>
      </dialog>
    </div>
  );
}
