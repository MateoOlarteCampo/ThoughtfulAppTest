import { describeExpiry, expiryStatus, maskExpiry, monthsFrom, parseExpiry } from '../expiry';

describe('expiryStatus', () => {
  it('vale hasta el último día del mes impreso', () => {
    expect(expiryStatus('2026-08', new Date(2026, 7, 31, 23, 59))).toBe('soon');
    expect(expiryStatus('2026-08', new Date(2026, 8, 1))).toBe('expired');
  });

  it('distingue lo próximo de lo vigente', () => {
    const today = new Date(2026, 11, 23);
    expect(expiryStatus('2027-01', today)).toBe('soon');
    expect(expiryStatus('2027-12', today)).toBe('ok');
    expect(expiryStatus(null, today)).toBe('unknown');
  });
});

it('describe la fecha en español', () => {
  const today = new Date(2026, 11, 23);
  expect(describeExpiry('2026-10', today)).toBe('Venció en octubre de 2026');
  expect(describeExpiry('2027-08', today)).toBe('Vence en agosto de 2027');
});

it('da formato al escribir y permite borrar la barra', () => {
  expect(maskExpiry('082')).toBe('08/2');
  expect(maskExpiry('08/')).toBe('08');
  expect(maskExpiry('08/20279')).toBe('08/2027');
});

it.each([
  ['08/2027', '2027-08'],
  ['08/27', '2027-08'],
  ['13/2027', null],
  ['00/2027', null],
  ['08/202', null],
  ['', null],
])('interpreta %p como %p', (input, expected) => {
  expect(parseExpiry(input)).toBe(expected);
});

it('suma meses cruzando de año', () => {
  expect(monthsFrom(1, new Date(2026, 11, 31))).toBe('2027-01');
  expect(monthsFrom(-2, new Date(2026, 0, 31))).toBe('2025-11');
});
