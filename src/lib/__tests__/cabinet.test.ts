import {
  countNeedingAttention, findRepeatedIngredients, groupByStatus, parseStored, sampleItems, upsertItem,
} from '../cabinet';

const today = new Date(2026, 11, 23);
const items = sampleItems(today);

it('agrupa por estado, con lo vencido primero', () => {
  expect(groupByStatus(items, today).map(({ status, items: all }) => [status, all.length])).toEqual([
    ['expired', 1],
    ['soon', 1],
    ['ok', 2],
  ]);
  expect(countNeedingAttention(items, today)).toBe(2);
});

it('detecta ingredientes repetidos entre productos distintos', () => {
  expect(findRepeatedIngredients(items)).toEqual([
    { ingredient: 'ibuprofen', names: ['Advil', 'Ibuprofen Dye Free'] },
  ]);
});

it('no cuenta dos veces un ingrediente dentro del mismo producto', () => {
  const item = { ...items[0], ingredients: ['ibuprofen', 'ibuprofen'] };
  expect(findRepeatedIngredients([item])).toEqual([]);
});

it('actualiza en vez de duplicar', () => {
  const updated = upsertItem(items, { ...items[0], units: 3 });
  expect(updated).toHaveLength(items.length);
  expect(updated[0].units).toBe(3);
});

it('recupera lo guardado y descarta lo dañado', () => {
  expect(parseStored(JSON.stringify(items))).toEqual(items);
  expect(parseStored('{no es json')).toEqual([]);
  expect(parseStored(JSON.stringify([items[0], { id: 1 }, null]))).toEqual([items[0]]);
  expect(parseStored(null)).toEqual([]);
});
