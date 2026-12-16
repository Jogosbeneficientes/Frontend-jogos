'use client';

import { useEffect, useRef, useState } from 'react';

interface QueryState<T> {
  data: T | undefined;
  loading: boolean;
  error: Error | undefined;
}

/**
 * Busca assíncrona simples com estados de carregamento e erro.
 * Refaz a busca quando `deps` muda. (Pode ser trocado por SWR/TanStack Query
 * quando houver API remota — a assinatura é parecida.)
 */
export function useQuery<T>(fetcher: () => Promise<T>, deps: readonly unknown[]): QueryState<T> {
  const [state, setState] = useState<QueryState<T>>({ data: undefined, loading: true, error: undefined });
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: undefined }));
    fetcherRef.current().then(
      (data) => { if (!cancelled) setState({ data, loading: false, error: undefined }); },
      (error: unknown) => {
        if (!cancelled) setState({ data: undefined, loading: false, error: error instanceof Error ? error : new Error(String(error)) });
      },
    );
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
