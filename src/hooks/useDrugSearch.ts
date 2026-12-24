import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, ApiErrorReason, DrugLabel, searchDrugs } from '../lib/openfda';

const DEBOUNCE_MS = 350;
export const MIN_QUERY = 3;

interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  results: DrugLabel[];
  total: number;
  /** Registros ya leídos de la API, incluidos los repetidos que no se muestran. */
  read: number;
  translatedTo: string | null;
  error: ApiErrorReason | null;
  more: 'idle' | 'loading' | 'error';
}

const IDLE: SearchState = {
  status: 'idle',
  results: [],
  total: 0,
  read: 0,
  translatedTo: null,
  error: null,
  more: 'idle',
};

const productKey = (drug: DrugLabel) =>
  `${drug.brandName}|${drug.genericName}|${drug.manufacturer}`.toLowerCase();

/** openFDA repite el mismo producto en varias fichas: deja solo la primera. */
export const withoutRepeats = (drugs: DrugLabel[]) => {
  const seen = new Set<string>();
  return drugs.filter((drug) => {
    const key = productKey(drug);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const reasonOf = (error: unknown): ApiErrorReason =>
  error instanceof ApiError ? error.reason : 'server';

export const useDrugSearch = (query: string) => {
  const term = query.trim();
  const [state, setState] = useState<SearchState>(IDLE);
  const [attempt, setAttempt] = useState(0);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    if (term.length < MIN_QUERY) {
      setState(IDLE);
      return;
    }
    const current = new AbortController();
    controller.current = current;
    setState({ ...IDLE, status: 'loading' });

    const timer = setTimeout(async () => {
      try {
        const page = await searchDrugs(term, { signal: current.signal });
        if (current.signal.aborted) return;
        setState({
          ...IDLE,
          status: 'success',
          results: withoutRepeats(page.results),
          total: page.total,
          read: page.results.length,
          translatedTo: page.translatedTo,
        });
      } catch (error) {
        if (current.signal.aborted) return;
        setState({ ...IDLE, status: 'error', error: reasonOf(error) });
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      current.abort();
    };
  }, [term, attempt]);

  const loadMore = useCallback(async () => {
    const signal = controller.current?.signal;
    setState((previous) => ({ ...previous, more: 'loading' }));
    try {
      const page = await searchDrugs(term, { skip: state.read, signal });
      if (signal?.aborted) return;
      setState((previous) => ({
        ...previous,
        results: withoutRepeats([...previous.results, ...page.results]),
        read: previous.read + page.results.length,
        more: 'idle',
      }));
    } catch {
      if (!signal?.aborted) setState((previous) => ({ ...previous, more: 'error' }));
    }
  }, [term, state.read]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { ...state, hasMore: state.read < state.total, loadMore, retry };
};
