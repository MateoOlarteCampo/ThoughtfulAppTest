export interface TextBlock {
  type: 'paragraph' | 'bullet';
  text: string;
}

const HEADING = new RegExp(
  '^(?:\\d{1,2}(?:\\.\\d+)?\\s+)?(?:' +
    [
      'indications?\\s*(?:and|&)\\s*usage',
      'dosage\\s*(?:and|&)\\s*administration',
      'warnings?\\s*(?:and|&)\\s*precautions',
      'contraindications',
      'drug interactions',
      'adverse reactions',
      'use in specific populations',
      'how supplied(?:\\s*/\\s*storage and handling)?',
      'storage and handling',
      'active ingredients?',
      'inactive ingredients?',
      'other information',
      'directions',
      'warnings?',
      'uses',
    ].join('|') +
    ')\\b\\s*:?\\s*',
  'i',
);

const PARAGRAPH_LENGTH = 320;

/** Las fichas llegan como un solo párrafo enorme: lo agrupa en trozos legibles. */
const splitParagraph = (text: string) => {
  const paragraphs: string[] = [];
  let current = '';
  for (const sentence of text.split(/(?<=[.!?])\s+(?=[A-Z])/)) {
    if (current && current.length + sentence.length > PARAGRAPH_LENGTH) {
      paragraphs.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  return current ? [...paragraphs, current] : paragraphs;
};

export const toBlocks = (values: string[] | undefined): TextBlock[] =>
  (values ?? []).flatMap((value) => {
    const text = value.replace(/\s+/g, ' ').trim().replace(HEADING, '');
    return text
      .split(/\s(?=\d{1,2}\.\d{1,2}\s+[A-Z][a-z])/)
      .flatMap((part) => {
        const [intro, ...bullets] = part.split(/\s*[•●■▪]\s*/);
        return [
          ...splitParagraph(intro.trim()).map((p): TextBlock => ({ type: 'paragraph', text: p })),
          ...bullets
            .filter((bullet) => bullet.trim())
            .map((bullet): TextBlock => ({ type: 'bullet', text: bullet.trim() })),
        ];
      });
  });

/** «ADVIL PM» → «Advil PM». Solo toca textos escritos por completo en mayúsculas. */
export const readableName = (text: string) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean !== clean.toUpperCase()) return clean;
  return clean
    .split(' ')
    .map((word) => {
      if (word === 'AND') return 'and';
      return word.length <= 2 ? word : word[0] + word.slice(1).toLowerCase();
    })
    .join(' ');
};
