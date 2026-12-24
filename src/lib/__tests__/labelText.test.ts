import { readableName, toBlocks } from '../labelText';

it('quita el título repetido al inicio', () => {
  expect(toBlocks(['1 INDICATIONS AND USAGE Advil is indicated for pain.'])).toEqual([
    { type: 'paragraph', text: 'Advil is indicated for pain.' },
  ]);
});

it('separa subsecciones sin romper los decimales', () => {
  const texts = toBlocks(['2.1 Adult Dosage Take 2.5 mg daily. 2.2 Pediatric Dosage Ask a doctor.']).map(
    ({ text }) => text,
  );
  expect(texts).toEqual(['2.1 Adult Dosage Take 2.5 mg daily.', '2.2 Pediatric Dosage Ask a doctor.']);
});

it('divide los textos muy largos', () => {
  const text = 'This sentence is here to make the paragraph long enough. '.repeat(20);
  const blocks = toBlocks([text]);
  expect(blocks.length).toBeGreaterThan(2);
  expect(blocks.map((block) => block.text).join(' ')).toBe(text.trim());
});

it('devuelve vacío si no hay texto', () => {
  expect(toBlocks(undefined)).toEqual([]);
});

it('solo corrige nombres en mayúsculas', () => {
  expect(readableName('TYLENOL  8 HR')).toBe('Tylenol 8 HR');
  expect(readableName("Children's Advil")).toBe("Children's Advil");
});
