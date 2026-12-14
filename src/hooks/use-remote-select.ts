'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  SearchableSelectOptionItem,
  UseRemoteSelectConfig,
  UseRemoteSelectResult
} from '@/types/pages';

export function useRemoteSelect({
  fetchPage,
  fallbackOptions = [],
  pageSize = 20,
  enabled = true,
  resetKey = ''
}: UseRemoteSelectConfig): UseRemoteSelectResult {
  const [options, setOptions] = useState<SearchableSelectOptionItem[]>([]);
  const [search, setSearchState] = useState('');
  const [queryState, setQueryState] = useState({
    page: 1,
    q: '',
    key: resetKey
  });
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRef = useRef(fetchPage);
  const fallbackRef = useRef(fallbackOptions);
  const requestSeqRef = useRef(0);

  useEffect(() => {
    fetchRef.current = fetchPage;
  }, [fetchPage]);

  useEffect(() => {
    fallbackRef.current = fallbackOptions;
  }, [fallbackOptions]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const nextQ = search.trim();
      setQueryState((prev) => {
        if (prev.q === nextQ && prev.key === resetKey) return prev;
        return { page: 1, q: nextQ, key: resetKey };
      });
    }, 220);
    return () => clearTimeout(timer);
  }, [search, resetKey]);

  useEffect(() => {
    if (!enabled) return;

    if (queryState.key !== resetKey) {
      requestSeqRef.current += 1;
      setSearchState('');
      setOptions([]);
      setTotal(0);
      setHasMore(false);
      setQueryState({ page: 1, q: '', key: resetKey });
      return;
    }

    const seq = ++requestSeqRef.current;
    setIsLoading(true);

    fetchRef
      .current({ page: queryState.page, limit: pageSize, q: queryState.q })
      .then((res) => {
        if (seq !== requestSeqRef.current) return;
        setTotal(res.total);
        setHasMore(res.hasMore);
        setOptions((prev) => {
          if (queryState.page === 1) return res.options;
          const seen = new Set(prev.map((o) => o.value));
          const merged = [...prev];
          for (const opt of res.options) {
            if (!seen.has(opt.value)) {
              seen.add(opt.value);
              merged.push(opt);
            }
          }
          return merged;
        });
      })
      .catch(() => {
        if (seq !== requestSeqRef.current) return;
        if (queryState.page === 1) {
          const fallback = fallbackRef.current;
          const filtered = queryState.q
            ? fallback.filter((o) =>
                o.label.toLowerCase().includes(queryState.q.toLowerCase())
              )
            : fallback;
          setOptions(filtered.slice(0, pageSize));
          setTotal(filtered.length);
          setHasMore(filtered.length > pageSize);
        }
      })
      .finally(() => {
        if (seq === requestSeqRef.current) {
          setIsLoading(false);
        }
      });
  }, [enabled, queryState, pageSize, resetKey]);

  const setSearch = useCallback((q: string) => {
    setSearchState(q);
  }, []);

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    setQueryState((prev) => ({ ...prev, page: prev.page + 1 }));
  }, [isLoading, hasMore]);

  const reset = useCallback(() => {
    setSearchState('');
    setOptions([]);
    setQueryState((prev) => ({ page: 1, q: '', key: prev.key }));
  }, []);

  return {
    options,
    total,
    hasMore,
    isLoading,
    search,
    setSearch,
    loadMore,
    reset
  };
}
