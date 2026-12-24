/**
 * openFDA solo conoce los nombres en inglés que se usan en Estados Unidos.
 * Aquí van los nombres en español que NO coinciden por prefijo con el inglés.
 */
const SYNONYMS: Record<string, string> = {
  'acido acetilsalicilico': 'aspirin',
  'acido folico': 'folic acid',
  'acido valproico': 'valproic acid',
  aciclovir: 'acyclovir',
  adrenalina: 'epinephrine',
  albendazol: 'albendazole',
  amlodipino: 'amlodipine',
  amoxicilina: 'amoxicillin',
  aspirina: 'aspirin',
  atorvastatina: 'atorvastatin',
  azitromicina: 'azithromycin',
  cefalexina: 'cephalexin',
  cetirizina: 'cetirizine',
  ciprofloxacino: 'ciprofloxacin',
  claritromicina: 'clarithromycin',
  clorfeniramina: 'chlorpheniramine',
  clotrimazol: 'clotrimazole',
  dexametasona: 'dexamethasone',
  dextrometorfano: 'dextromethorphan',
  diclofenaco: 'diclofenac',
  difenhidramina: 'diphenhydramine',
  enalaprilo: 'enalapril',
  escitalopram: 'escitalopram',
  esomeprazol: 'esomeprazole',
  famotidina: 'famotidine',
  fluconazol: 'fluconazole',
  fluoxetina: 'fluoxetine',
  furosemida: 'furosemide',
  glibenclamida: 'glyburide',
  hidroclorotiazida: 'hydrochlorothiazide',
  hidrocortisona: 'hydrocortisone',
  ibuprofeno: 'ibuprofen',
  insulina: 'insulin',
  levotiroxina: 'levothyroxine',
  loperamida: 'loperamide',
  loratadina: 'loratadine',
  losartan: 'losartan',
  metformina: 'metformin',
  metronidazol: 'metronidazole',
  naproxeno: 'naproxen',
  omeprazol: 'omeprazole',
  pantoprazol: 'pantoprazole',
  paracetamol: 'acetaminophen',
  penicilina: 'penicillin',
  prednisona: 'prednisone',
  salbutamol: 'albuterol',
  sertralina: 'sertraline',
  simvastatina: 'simvastatin',
  vitamina: 'vitamin',
};

const MIN_PREFIX = 5;

/** Minúsculas, sin tildes y sin símbolos que la API interprete como operadores. */
export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Traduce coincidencias exactas: la frase completa primero, luego palabra por palabra. */
export const translate = (query: string) => {
  const text = normalize(query);
  return SYNONYMS[text] ?? text.split(' ').map((word) => SYNONYMS[word] ?? word).join(' ');
};

/** Traduce una palabra a medio escribir («parace» → «acetaminophen»). */
export const translatePrefix = (query: string) => {
  const text = normalize(query);
  if (text.length < MIN_PREFIX) return null;
  const match = Object.keys(SYNONYMS).find((name) => name.startsWith(text));
  return match ? SYNONYMS[match] : null;
};
