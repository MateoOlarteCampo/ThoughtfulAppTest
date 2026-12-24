import { Expiry, ExpiryStatus, expiryStatus, monthsFrom } from './expiry';
import { DrugSummary } from './openfda';

export interface CabinetDetails {
  expiry: Expiry | null;
  units: number | null;
  place: string;
}

export interface CabinetItem extends DrugSummary, CabinetDetails {}

export const upsertItem = (items: CabinetItem[], item: CabinetItem) =>
  items.some(({ id }) => id === item.id)
    ? items.map((current) => (current.id === item.id ? item : current))
    : [...items, item];

export const removeItem = (items: CabinetItem[], id: string) =>
  items.filter((item) => item.id !== id);

export interface CabinetGroup {
  status: ExpiryStatus;
  title: string;
  items: CabinetItem[];
}

const GROUPS: { status: ExpiryStatus; title: string }[] = [
  { status: 'expired', title: 'Vencidos' },
  { status: 'soon', title: 'Vencen pronto' },
  { status: 'ok', title: 'Al día' },
  { status: 'unknown', title: 'Sin fecha' },
];

export const groupByStatus = (items: CabinetItem[], today = new Date()): CabinetGroup[] =>
  GROUPS.map(({ status, title }) => ({
    status,
    title,
    items: items
      .filter((item) => expiryStatus(item.expiry, today) === status)
      .sort(
        (a, b) =>
          (a.expiry ?? '').localeCompare(b.expiry ?? '') || a.brandName.localeCompare(b.brandName),
      ),
  })).filter((group) => group.items.length > 0);

export const countNeedingAttention = (items: CabinetItem[], today = new Date()) =>
  items.filter((item) => ['expired', 'soon'].includes(expiryStatus(item.expiry, today))).length;

export interface RepeatedIngredient {
  ingredient: string;
  names: string[];
}

/** Ingredientes activos presentes en más de un producto: riesgo de tomar dosis doble. */
export const findRepeatedIngredients = (items: CabinetItem[]): RepeatedIngredient[] => {
  const names = new Map<string, string[]>();
  for (const item of items) {
    for (const ingredient of new Set(item.ingredients)) {
      names.set(ingredient, [...(names.get(ingredient) ?? []), item.brandName]);
    }
  }
  return [...names]
    .filter(([, products]) => products.length > 1)
    .map(([ingredient, products]) => ({ ingredient, names: products }));
};

const isItem = (value: unknown): value is CabinetItem => {
  const item = value as CabinetItem | null;
  return (
    typeof item?.id === 'string' &&
    typeof item.brandName === 'string' &&
    Array.isArray(item.ingredients) &&
    (item.expiry === null || /^\d{4}-\d{2}$/.test(item.expiry))
  );
};

/** Lo guardado puede venir de otra versión o estar dañado: descarta lo que no sirva. */
export const parseStored = (json: string | null): CabinetItem[] => {
  if (!json) return [];
  try {
    const data: unknown = JSON.parse(json);
    return Array.isArray(data) ? data.filter(isItem) : [];
  } catch {
    return [];
  }
};

/** Productos reales de openFDA con fechas relativas a hoy, para probar la app sin escribir. */
export const sampleItems = (today = new Date()): CabinetItem[] => [
  {
    id: '1a665e64-9f30-be37-4a83-38789f1f1e89',
    brandName: 'Advil',
    genericName: 'Ibuprofen',
    manufacturer: 'Haleon US Holdings LLC',
    ingredients: ['ibuprofen'],
    kind: 'otc',
    routes: ['oral'],
    expiry: monthsFrom(8, today),
    units: 24,
    place: 'Cocina',
  },
  {
    id: '00653b7c-7099-487e-9a01-e89781c21323',
    brandName: 'Ibuprofen Dye Free',
    genericName: 'Ibuprofen',
    manufacturer: 'CVS Pharmacy',
    ingredients: ['ibuprofen'],
    kind: 'otc',
    routes: ['oral'],
    expiry: monthsFrom(1, today),
    units: 60,
    place: 'Baño',
  },
  {
    id: '015a6179-bacb-452d-b594-4de628ddc11d',
    brandName: 'Tylenol Extra Strength',
    genericName: 'Acetaminophen',
    manufacturer: 'Kenvue Brands LLC',
    ingredients: ['acetaminophen'],
    kind: 'otc',
    routes: ['oral'],
    expiry: monthsFrom(14, today),
    units: 12,
    place: 'Mesa de noche',
  },
  {
    id: '20938e05-bc3e-51aa-e054-00144ff88e88',
    brandName: 'Claritin',
    genericName: 'Loratadine',
    manufacturer: 'Bayer HealthCare LLC.',
    ingredients: ['loratadine'],
    kind: 'otc',
    routes: ['oral'],
    expiry: monthsFrom(-2, today),
    units: 5,
    place: 'Baño',
  },
];
