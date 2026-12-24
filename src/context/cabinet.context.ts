import { createContext, useContext } from 'react';
import { CabinetItem } from '../lib/cabinet';

export interface CabinetContextProps {
  items: CabinetItem[];
  /** false mientras se lee lo guardado en el dispositivo. */
  ready: boolean;
  /** true si el dispositivo rechazó el último guardado. */
  saveFailed: boolean;
  save: (item: CabinetItem) => void;
  remove: (id: string) => void;
  loadSample: () => void;
}

export const CabinetContext = createContext<CabinetContextProps | null>(null);

export const useCabinet = () => {
  const cabinet = useContext(CabinetContext);
  if (!cabinet) throw new Error('useCabinet necesita un CabinetProvider');
  return cabinet;
};
