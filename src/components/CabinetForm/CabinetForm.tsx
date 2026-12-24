import { useState } from 'react';
import { useCabinet } from '../../context/cabinet.context';
import { formatExpiryInput, maskExpiry, parseExpiry } from '../../lib/expiry';
import type { DrugSummary } from '../../lib/openfda';
import Button from '../Button/Button';
import { Heading, Small } from '../Typography/Typography';
import Field from './Field';
import { StyledActions, StyledForm, StyledRow, StyledSaved } from './styles';

/** Copia solo el resumen: guardar la ficha entera llenaría el almacenamiento. */
const summaryOf = ({
  id, brandName, genericName, manufacturer, ingredients, kind, routes,
}: DrugSummary): DrugSummary => ({
  id, brandName, genericName, manufacturer, ingredients, kind, routes,
});

const CabinetForm = ({ drug }: { drug: DrugSummary }) => {
  const { items, save, remove } = useCabinet();
  const item = items.find(({ id }) => id === drug.id);

  const [expiry, setExpiry] = useState(formatExpiryInput(item?.expiry ?? null));
  const [units, setUnits] = useState(item?.units?.toString() ?? '');
  const [place, setPlace] = useState(item?.place ?? '');
  const [expiryError, setExpiryError] = useState<string>();
  const [message, setMessage] = useState('');

  const edit = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setMessage('');
  };

  const handleSave = () => {
    const parsed = parseExpiry(expiry);
    if (expiry && !parsed) {
      setExpiryError('Escribe mes y año, por ejemplo 08/2027.');
      return;
    }
    setExpiryError(undefined);
    setExpiry(formatExpiryInput(parsed));
    save({
      ...summaryOf(drug),
      expiry: parsed,
      units: units ? Number(units) : null,
      place: place.trim(),
    });
    setMessage(item ? 'Cambios guardados.' : 'Guardado en tu botiquín.');
  };

  const handleRemove = () => {
    remove(drug.id);
    setMessage('Lo quitamos de tu botiquín. Si fue sin querer, vuelve a guardarlo.');
  };

  return (
    <StyledForm>
      <Heading>{item ? 'En tu botiquín' : '¿Lo tienes en casa?'}</Heading>
      {!item && <Small>Guárdalo y te mostraremos cuándo está por vencer.</Small>}
      <StyledRow>
        <Field
          label="Vencimiento"
          placeholder="MM/AAAA"
          inputMode="numeric"
          value={expiry}
          onChangeText={edit((text: string) => {
            setExpiry(maskExpiry(text));
            setExpiryError(undefined);
          })}
          error={expiryError}
          onSubmitEditing={handleSave}
        />
        <Field
          label="Unidades"
          placeholder="Ej.: 20"
          inputMode="numeric"
          value={units}
          onChangeText={edit((text: string) => setUnits(text.replace(/\D/g, '').slice(0, 4)))}
          onSubmitEditing={handleSave}
        />
        <Field
          label="Dónde está"
          placeholder="Ej.: Cocina"
          value={place}
          maxLength={40}
          onChangeText={edit(setPlace)}
          onSubmitEditing={handleSave}
        />
      </StyledRow>
      <StyledActions>
        <Button
          label={item ? 'Guardar cambios' : 'Guardar en mi botiquín'}
          iconName={item ? undefined : 'plus'}
          onPress={handleSave}
        />
        {item && (
          <Button label="Quitar" variant="quiet" iconName="trash" onPress={handleRemove} />
        )}
      </StyledActions>
      <StyledSaved role="status" aria-live="polite">
        {message}
      </StyledSaved>
    </StyledForm>
  );
};

export default CabinetForm;
