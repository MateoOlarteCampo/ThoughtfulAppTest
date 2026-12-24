/** Mes de vencimiento tal como viene en la caja, en formato AAAA-MM. */
export type Expiry = string;
export type ExpiryStatus = 'expired' | 'soon' | 'ok' | 'unknown';

export const SOON_DAYS = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const split = (expiry: Expiry) => expiry.split('-').map(Number) as [number, number];

/** Un medicamento que vence en «08/2027» sirve hasta el último día de agosto. */
const firstInvalidDay = (expiry: Expiry) => {
  const [year, month] = split(expiry);
  return new Date(year, month, 1);
};

export const expiryStatus = (expiry: Expiry | null, today = new Date()): ExpiryStatus => {
  if (!expiry) return 'unknown';
  const remaining = firstInvalidDay(expiry).getTime() - today.getTime();
  if (remaining <= 0) return 'expired';
  return remaining <= SOON_DAYS * DAY_MS ? 'soon' : 'ok';
};

export const describeExpiry = (expiry: Expiry | null, today = new Date()) => {
  if (!expiry) return 'Sin fecha de vencimiento';
  const [year, month] = split(expiry);
  const verb = expiryStatus(expiry, today) === 'expired' ? 'Venció' : 'Vence';
  return `${verb} en ${MONTHS[month - 1]} de ${year}`;
};

/** Da formato MM/AAAA mientras se escribe, sin estorbar al borrar. */
export const maskExpiry = (input: string) => {
  const digits = input.replace(/\D/g, '').slice(0, 6);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

/** Acepta MM/AAAA y MM/AA. Devuelve null si la fecha no es válida. */
export const parseExpiry = (input: string): Expiry | null => {
  const match = /^(\d{2})\/(\d{2}|\d{4})$/.exec(input.trim());
  if (!match) return null;
  const month = Number(match[1]);
  const year = Number(match[2].length === 2 ? `20${match[2]}` : match[2]);
  if (month < 1 || month > 12 || year < 2000 || year > 2099) return null;
  return `${year}-${match[1]}`;
};

export const formatExpiryInput = (expiry: Expiry | null) => {
  if (!expiry) return '';
  const [year, month] = expiry.split('-');
  return `${month}/${year}`;
};

export const monthsFrom = (offset: number, today = new Date()): Expiry => {
  const date = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};
