import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CabinetContext } from '../context/cabinet.context';
import { CabinetItem, parseStored, removeItem, sampleItems, upsertItem } from '../lib/cabinet';

export const STORAGE_KEY = 'botiquin:v1';

const CabinetProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CabinetItem[]>([]);
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const readFailed = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => setItems(parseStored(json)))
      .catch(() => {
        readFailed.current = true;
        setSaveFailed(true);
      })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    // Escribir sin haber leído lo guardado borraría el botiquín.
    if (!ready || readFailed.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items))
      .then(() => setSaveFailed(false))
      .catch(() => setSaveFailed(true));
  }, [items, ready]);

  const save = useCallback((item: CabinetItem) => setItems((all) => upsertItem(all, item)), []);
  const remove = useCallback((id: string) => setItems((all) => removeItem(all, id)), []);
  const loadSample = useCallback(() => setItems(sampleItems()), []);

  const value = useMemo(
    () => ({ items, ready, saveFailed, save, remove, loadSample }),
    [items, ready, saveFailed, save, remove, loadSample],
  );

  return <CabinetContext.Provider value={value}>{children}</CabinetContext.Provider>;
};

export default CabinetProvider;
