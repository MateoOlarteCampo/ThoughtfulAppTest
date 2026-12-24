import { ApiError, buildSearch, clearCache, getDrug, parseLabel, searchDrugs } from '../openfda';

const ID = '1a665e64-9f30-be37-4a83-38789f1f1e89';
const label = {
  set_id: ID,
  indications_and_usage: ['Uses • headache • toothache'],
  warnings: ['Warnings Allergy alert: may cause a reaction.'],
  openfda: {
    brand_name: ['ADVIL PM'],
    generic_name: ['IBUPROFEN'],
    manufacturer_name: ['Haleon'],
    substance_name: ['IBUPROFEN'],
    product_type: ['HUMAN OTC DRUG'],
    route: ['ORAL'],
  },
};

const respond = (status: number, body: unknown = {}) => ({
  ok: status < 400,
  status,
  json: async () => body,
});
const page = (...results: unknown[]) =>
  respond(200, { meta: { results: { total: results.length } }, results });

const fetchMock = jest.fn();
beforeEach(() => {
  clearCache();
  fetchMock.mockReset();
  globalThis.fetch = fetchMock;
});

describe('buildSearch', () => {
  it('exige todas las palabras, por marca o por genérico', () => {
    expect(buildSearch('Advil PM')).toBe(
      '(openfda.brand_name:advil*+openfda.generic_name:advil*)+AND+' +
        '(openfda.brand_name:pm*+openfda.generic_name:pm*)',
    );
  });

  it('no deja pasar operadores de la API', () => {
    expect(buildSearch('a") OR *:*&limit=999')).not.toMatch(/["&=]|OR/);
  });
});

describe('parseLabel', () => {
  it('convierte la respuesta en un medicamento legible', () => {
    const drug = parseLabel(label);
    expect(drug).toMatchObject({
      brandName: 'Advil PM',
      ingredients: ['ibuprofen'],
      kind: 'otc',
      routes: ['oral'],
    });
    expect(drug.sections.map(({ title }) => title)).toEqual(['Para qué sirve', 'Advertencias']);
    expect(drug.sections[0].blocks).toEqual([
      { type: 'bullet', text: 'headache' },
      { type: 'bullet', text: 'toothache' },
    ]);
  });

  it('soporta fichas sin datos de openfda', () => {
    expect(parseLabel({ set_id: 'x' })).toMatchObject({ brandName: 'Sin nombre', ingredients: [] });
  });
});

describe('searchDrugs', () => {
  it('traduce el nombre en español y lo informa', async () => {
    fetchMock.mockResolvedValue(page(label));
    const result = await searchDrugs('Paracetamol');
    expect(fetchMock.mock.calls[0][0]).toContain('acetaminophen*');
    expect(result.translatedTo).toBe('acetaminophen');
  });

  it('traduce palabras a medio escribir solo si no hubo resultados', async () => {
    fetchMock.mockResolvedValueOnce(respond(404)).mockResolvedValueOnce(page(label));
    const result = await searchDrugs('parace');
    expect(fetchMock.mock.calls[0][0]).toContain('parace*');
    expect(fetchMock.mock.calls[1][0]).toContain('acetaminophen*');
    expect(result.results).toHaveLength(1);
  });

  it('trata el 404 como cero resultados', async () => {
    fetchMock.mockResolvedValue(respond(404));
    await expect(searchDrugs('zzz')).resolves.toMatchObject({ results: [], total: 0 });
  });

  it.each([
    [429, 'rate-limit'],
    [500, 'server'],
  ])('distingue el error %i', async (status, reason) => {
    fetchMock.mockResolvedValue(respond(status));
    await expect(searchDrugs('advil')).rejects.toEqual(new ApiError(reason as 'server'));
    await expect(searchDrugs('advil')).rejects.toMatchObject({ reason });
  });

  it('informa los fallos de red', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(searchDrugs('advil')).rejects.toMatchObject({ reason: 'network' });
  });
});

describe('getDrug', () => {
  it('reutiliza lo que ya trajo la búsqueda', async () => {
    fetchMock.mockResolvedValue(page(label));
    await searchDrugs('advil');
    await expect(getDrug(ID)).resolves.toMatchObject({ brandName: 'Advil PM' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('ignora identificadores que no lo parecen', async () => {
    await expect(getDrug('x" OR *')).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
