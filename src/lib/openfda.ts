import { readableName, TextBlock, toBlocks } from './labelText';
import { normalize, translate, translatePrefix } from './synonyms';

const ENDPOINT = 'https://api.fda.gov/drug/label.json';
const TIMEOUT_MS = 15_000;
export const PAGE_SIZE = 10;

export type DrugKind = 'otc' | 'prescription' | 'other';

export interface DrugSummary {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  ingredients: string[];
  kind: DrugKind;
  routes: string[];
}

export interface LabelSection {
  key: string;
  title: string;
  blocks: TextBlock[];
}

export interface DrugLabel extends DrugSummary {
  boxedWarning: TextBlock[];
  sections: LabelSection[];
}

export interface SearchPage {
  results: DrugLabel[];
  total: number;
  /** Término con el que se buscó de verdad, si hubo que traducirlo. */
  translatedTo: string | null;
}

type RawLabel = Record<string, unknown> & {
  set_id: string;
  openfda?: Record<string, string[] | undefined>;
};

export type ApiErrorReason = 'network' | 'rate-limit' | 'server';

export class ApiError extends Error {
  constructor(readonly reason: ApiErrorReason) {
    super(reason);
    this.name = 'ApiError';
  }
}

/** Título en español y campos de openFDA de donde sale, en orden de lectura. */
const SECTIONS: { title: string; fields: string[] }[] = [
  { title: 'Para qué sirve', fields: ['indications_and_usage'] },
  { title: 'Cómo se usa', fields: ['dosage_and_administration'] },
  { title: 'Cuándo no usarlo', fields: ['do_not_use', 'contraindications'] },
  { title: 'Advertencias', fields: ['warnings', 'warnings_and_cautions'] },
  { title: 'Consulta antes de usarlo', fields: ['ask_doctor', 'ask_doctor_or_pharmacist'] },
  { title: 'Interacciones', fields: ['drug_interactions'] },
  { title: 'Efectos adversos', fields: ['stop_use', 'adverse_reactions'] },
  { title: 'Embarazo y lactancia', fields: ['pregnancy_or_breast_feeding', 'pregnancy'] },
  { title: 'Ingrediente activo', fields: ['active_ingredient'] },
  { title: 'Conservación', fields: ['storage_and_handling', 'how_supplied'] },
];

const kindOf = (productType = ''): DrugKind => {
  if (productType.includes('OTC')) return 'otc';
  if (productType.includes('PRESCRIPTION')) return 'prescription';
  return 'other';
};

export const parseLabel = (raw: RawLabel): DrugLabel => {
  const fda = raw.openfda ?? {};
  const field = (name: string) => raw[name] as string[] | undefined;
  const genericName = readableName(fda.generic_name?.[0] ?? '');

  return {
    id: raw.set_id,
    brandName: readableName(fda.brand_name?.[0] ?? '') || genericName || 'Sin nombre',
    genericName,
    manufacturer: fda.manufacturer_name?.[0] ?? '',
    ingredients: (fda.substance_name ?? fda.generic_name ?? []).map((name) => name.toLowerCase()),
    kind: kindOf(fda.product_type?.[0]),
    routes: (fda.route ?? []).map((route) => route.toLowerCase()),
    boxedWarning: toBlocks(field('boxed_warning')),
    sections: SECTIONS.map(({ title, fields }) => ({
      key: fields[0],
      title,
      blocks: fields.flatMap((name) => toBlocks(field(name))),
    })).filter((section) => section.blocks.length > 0),
  };
};

export const buildSearch = (term: string) =>
  normalize(term)
    .split(' ')
    .filter(Boolean)
    .map((word) => {
      const pattern = word.length > 1 ? `${word}*` : word;
      return `(openfda.brand_name:${pattern}+openfda.generic_name:${pattern})`;
    })
    .join('+AND+');

const request = async (params: string, signal?: AbortSignal) => {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort);
  const timer = setTimeout(abort, TIMEOUT_MS);

  try {
    const response = await fetch(`${ENDPOINT}?${params}`, { signal: controller.signal });
    // openFDA responde 404 cuando la búsqueda es válida pero no tiene resultados.
    if (response.status === 404) return { results: [] as RawLabel[], total: 0 };
    if (response.status === 429) throw new ApiError('rate-limit');
    if (!response.ok) throw new ApiError('server');
    const body = await response.json();
    return {
      results: body.results as RawLabel[],
      total: body.meta.results.total as number,
    };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('network');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
};

/** Las fichas de una búsqueda ya vienen completas: el detalle las reutiliza. */
const cache = new Map<string, DrugLabel>();

export const clearCache = () => cache.clear();

export const searchDrugs = async (
  query: string,
  { skip = 0, signal }: { skip?: number; signal?: AbortSignal } = {},
): Promise<SearchPage> => {
  const run = (term: string) =>
    request(`search=${buildSearch(term)}&limit=${PAGE_SIZE}&skip=${skip}`, signal);

  const original = normalize(query);
  let term = translate(query);
  let page = await run(term);

  if (page.total === 0) {
    const guess = translatePrefix(query);
    if (guess && guess !== term) {
      term = guess;
      page = await run(guess);
    }
  }

  const results = page.results.map(parseLabel);
  results.forEach((drug) => cache.set(drug.id, drug));
  return { results, total: page.total, translatedTo: term === original ? null : term };
};

export const getDrug = async (id: string, signal?: AbortSignal): Promise<DrugLabel | null> => {
  const cached = cache.get(id);
  if (cached) return cached;
  // El id llega desde la URL: solo se consulta si parece un identificador.
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;

  const { results } = await request(`search=set_id:"${id}"&limit=1`, signal);
  if (!results[0]) return null;
  const drug = parseLabel(results[0]);
  cache.set(id, drug);
  return drug;
};
