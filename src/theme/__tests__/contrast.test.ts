import { AppTheme, darkTheme, lightTheme } from '../theme';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

type Color = keyof AppTheme['colors'];
const TEXT: [Color, Color][] = [
  ['text', 'background'], ['text', 'surface'], ['text', 'tint'],
  ['text', 'expiredTint'], ['text', 'soonTint'],
  ['muted', 'background'], ['muted', 'surface'],
  ['action', 'background'], ['action', 'surface'], ['action', 'tint'], ['onAction', 'action'],
  ['expired', 'background'], ['expired', 'surface'], ['expired', 'expiredTint'], ['surface', 'expired'],
  ['action', 'expiredTint'],
  ['soon', 'background'], ['soon', 'soonTint'], ['ok', 'background'], ['ok', 'surface'],
];
const GRAPHICS: [Color, Color][] = [
  ['control', 'surface'], ['control', 'background'], ['accent', 'surface'],
];

describe.each([['claro', lightTheme], ['oscuro', darkTheme]])('tema %s', (_, { colors }) => {
  it.each(TEXT)('%s sobre %s se lee bien (4.5:1)', (front, back) => {
    expect(contrast(colors[front], colors[back])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(GRAPHICS)('%s sobre %s se distingue (3:1)', (front, back) => {
    expect(contrast(colors[front], colors[back])).toBeGreaterThanOrEqual(3);
  });
});
