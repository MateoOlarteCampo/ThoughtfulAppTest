import AsyncStorage from '@react-native-async-storage/async-storage';
import { userEvent } from '@testing-library/react-native';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { clearCache } from '../../lib/openfda';
import { STORAGE_KEY } from '../../providers/CabinetProvider';

jest.mock('expo-font', () => ({ ...jest.requireActual('expo-font'), useFonts: () => [true, null] }));

const ID = '1a665e64-9f30-be37-4a83-38789f1f1e89';
const advil = {
  set_id: ID,
  indications_and_usage: ['Uses • headache'],
  openfda: {
    brand_name: ['ADVIL'],
    generic_name: ['IBUPROFEN'],
    manufacturer_name: ['Haleon'],
    substance_name: ['IBUPROFEN'],
    product_type: ['HUMAN OTC DRUG'],
  },
};
const found = {
  ok: true,
  status: 200,
  json: async () => ({ meta: { results: { total: 1 } }, results: [advil] }),
};

const fetchMock = jest.fn();
beforeEach(async () => {
  clearCache();
  await AsyncStorage.clear();
  fetchMock.mockReset().mockResolvedValue(found);
  globalThis.fetch = fetchMock;
});

const open = async (initialUrl: string) => {
  await renderRouter('./src/app', { initialUrl });
  return userEvent.setup();
};

it('busca, abre la ficha y guarda el medicamento con su vencimiento', async () => {
  const user = await open('/');
  await user.type(screen.getByLabelText('Buscar medicamento por nombre'), 'advil');
  await user.press(await screen.findByText('Advil'));

  expect(await screen.findByText('headache')).toBeTruthy();
  await user.type(screen.getByLabelText('Vencimiento'), '0899');
  await user.press(screen.getByText('Guardar en mi botiquín'));

  expect(await screen.findByText('Guardado en tu botiquín.')).toBeTruthy();
  await waitFor(async () => {
    const stored = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) ?? '[]');
    expect(stored).toEqual([expect.objectContaining({ id: ID, expiry: '2099-08' })]);
  });
});

it('no guarda una fecha imposible y explica cómo escribirla', async () => {
  const user = await open(`/medicamento/${ID}`);
  await user.type(await screen.findByLabelText('Vencimiento'), '1327');
  await user.press(screen.getByText('Guardar en mi botiquín'));

  expect(screen.getByText('Escribe mes y año, por ejemplo 08/2027.')).toBeTruthy();
  expect(screen.queryByText('Guardado en tu botiquín.')).toBeNull();
});

it('permite reintentar cuando falla la conexión', async () => {
  fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
  const user = await open('/');
  await user.type(screen.getByLabelText('Buscar medicamento por nombre'), 'advil');
  await user.press(await screen.findByText('Reintentar'));
  expect(await screen.findByText('Advil')).toBeTruthy();
});

it('muestra el botiquín de ejemplo con sus alertas', async () => {
  const user = await open('/botiquin');
  await user.press(await screen.findByText('Ver con datos de ejemplo'));
  expect(await screen.findByText('Vencidos')).toBeTruthy();
  expect(screen.getByText('Ibuprofen está repetido')).toBeTruthy();
});

it('no borra lo guardado si falla la lectura', async () => {
  await AsyncStorage.setItem(STORAGE_KEY, '["importante"]');
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('bloqueado'));
  await open('/botiquin');
  expect(await screen.findByText('No pudimos acceder al almacenamiento')).toBeTruthy();
  await act(async () => {});
  expect(await AsyncStorage.getItem(STORAGE_KEY)).toBe('["importante"]');
});
