import type { ApiErrorReason, DrugKind, DrugSummary } from './openfda';

export const ERROR_TEXT: Record<ApiErrorReason, string> = {
  network: 'No pudimos conectarnos con openFDA. Revisa tu conexión e inténtalo de nuevo.',
  'rate-limit': 'openFDA recibió demasiadas consultas seguidas. Espera un minuto e inténtalo de nuevo.',
  server: 'openFDA no está respondiendo bien en este momento. Inténtalo más tarde.',
};

const KIND_TEXT: Record<DrugKind, string | null> = {
  otc: 'Venta libre',
  prescription: 'Con receta',
  other: null,
};

const ROUTES: Record<string, string> = {
  oral: 'Vía oral',
  topical: 'Uso en la piel',
  ophthalmic: 'Uso en los ojos',
  nasal: 'Uso nasal',
  rectal: 'Vía rectal',
  vaginal: 'Vía vaginal',
  sublingual: 'Bajo la lengua',
  intravenous: 'Inyección en la vena',
  intramuscular: 'Inyección en el músculo',
  subcutaneous: 'Inyección bajo la piel',
  'respiratory (inhalation)': 'Inhalado',
  dental: 'Uso dental',
  transdermal: 'Parche en la piel',
  'auricular (otic)': 'Uso en los oídos',
};

const join = (parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ');

export const resultDetail = (drug: DrugSummary) => join([KIND_TEXT[drug.kind], drug.manufacturer]);

export const drugFacts = (drug: DrugSummary) =>
  join([KIND_TEXT[drug.kind], ...drug.routes.map((route) => ROUTES[route]), drug.manufacturer]);

export const plural = (count: number, one: string, many: string) =>
  `${count.toLocaleString('es')} ${count === 1 ? one : many}`;

/** «A, B y C». */
export const joinNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;
