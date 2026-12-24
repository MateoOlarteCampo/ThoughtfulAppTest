import { useRouter } from 'expo-router';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import Notice from '../../components/Notice/Notice';
import Screen from '../../components/Screen/Screen';
import SearchItem from '../../components/SearchItem/SearchItem';
import Skeleton from '../../components/Skeleton/Skeleton';
import { Body, headingLevel, Title } from '../../components/Typography/Typography';
import { useCabinet } from '../../context/cabinet.context';
import { CabinetItem, findRepeatedIngredients, groupByStatus } from '../../lib/cabinet';
import { joinNames, plural } from '../../lib/copy';
import { describeExpiry } from '../../lib/expiry';
import { readableName } from '../../lib/labelText';
import { StyledCount, StyledGroup, StyledGroupHeader, StyledGroupTitle, StyledHeader, StyledList } from './styles';

const detailOf = ({ expiry, units, place }: CabinetItem) => {
  const stock = [units !== null && plural(units, 'unidad', 'unidades'), place];
  return [describeExpiry(expiry), stock.filter(Boolean).join(' · ')].filter(Boolean).join('\n');
};

const CabinetScreen = () => {
  const router = useRouter();
  const { items, ready, saveFailed, loadSample } = useCabinet();
  const repeated = findRepeatedIngredients(items);

  return (
    <Screen>
      <StyledHeader>
        <Title>Mi botiquín</Title>
        {items.length > 0 && (
          <Body>{plural(items.length, 'medicamento guardado', 'medicamentos guardados')} en este dispositivo.</Body>
        )}
      </StyledHeader>

      {saveFailed && (
        <Notice tone="expired" title="No pudimos acceder al almacenamiento">
          <Body>Los cambios que hagas ahora se perderán al cerrar la app.</Body>
        </Notice>
      )}

      {!ready && <Skeleton label="Abriendo tu botiquín" rows={3} />}

      {ready && items.length === 0 && (
        <Card
          iconName="cabinet"
          title="Aún no has guardado nada"
          text="Busca los medicamentos que tienes en casa y anota su fecha de vencimiento. Todo se queda en este dispositivo."
        >
          <Button label="Buscar un medicamento" onPress={() => router.navigate('/')} />
          <Button label="Ver con datos de ejemplo" variant="secondary" onPress={loadSample} />
        </Card>
      )}

      {repeated.map(({ ingredient, names }) => (
        <Notice key={ingredient} tone="soon" title={`${readableName(ingredient.toUpperCase())} está repetido`}>
          <Body>
            Lo contienen {joinNames(names)}. Tomarlos a la vez puede duplicar la dosis: consulta
            antes con un profesional.
          </Body>
        </Notice>
      ))}

      {groupByStatus(items).map((group) => (
        <StyledGroup key={group.status}>
          <StyledGroupHeader>
            <StyledGroupTitle {...headingLevel(2)} $status={group.status}>
              {group.title}
            </StyledGroupTitle>
            <StyledCount>{group.items.length}</StyledCount>
          </StyledGroupHeader>
          <StyledList>
            {group.items.map((item) => (
              <SearchItem key={item.id} drug={item} detail={detailOf(item)} />
            ))}
          </StyledList>
        </StyledGroup>
      ))}
    </Screen>
  );
};

export default CabinetScreen;
