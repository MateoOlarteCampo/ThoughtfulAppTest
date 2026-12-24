import { useCallback, useEffect, useState } from 'react';
import { ApiError, ApiErrorReason, DrugLabel, getDrug } from '../lib/openfda';

type DrugState =
  | { status: 'loading' }
  | { status: 'success'; drug: DrugLabel }
  | { status: 'not-found' }
  | { status: 'error'; error: ApiErrorReason };

export const useDrug = (id: string) => {
  const [state, setState] = useState<DrugState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });
    getDrug(id, controller.signal)
      .then((drug) => {
        if (controller.signal.aborted) return;
        setState(drug ? { status: 'success', drug } : { status: 'not-found' });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', error: error instanceof ApiError ? error.reason : 'server' });
      });
    return () => controller.abort();
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { state, retry };
};
