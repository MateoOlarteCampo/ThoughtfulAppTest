import { useRouter } from 'expo-router';
import Head from 'expo-router/head';
import { Platform } from 'react-native';
import Accordion from '../../components/Accordion/Accordion';
import Button from '../../components/Button/Button';
import CabinetForm from '../../components/CabinetForm/CabinetForm';
import Card from '../../components/Card/Card';
import LabelBlocks from '../../components/LabelBlocks/LabelBlocks';
import Notice from '../../components/Notice/Notice';
import Screen from '../../components/Screen/Screen';
import Skeleton from '../../components/Skeleton/Skeleton';
import { Body, Heading, Small, Title } from '../../components/Typography/Typography';
import { useCabinet } from '../../context/cabinet.context';
import { useDrug } from '../../hooks/useDrug';
import { drugFacts, ERROR_TEXT } from '../../lib/copy';
import { StyledHeader, StyledSections } from './styles';

const DrugScreen = ({ id }: { id: string }) => {
  const router = useRouter();
  const { items, ready } = useCabinet();
  const { state, retry } = useDrug(id);
  // Lo guardado permite mostrar el medicamento aunque no haya conexión.
  const drug = state.status === 'success' ? state.drug : items.find((item) => item.id === id);

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen>
      {Platform.OS === 'web' && (
        <Head>
          <title>{drug ? `${drug.brandName} · Botiquín` : 'Botiquín'}</title>
        </Head>
      )}
      <Button label="Volver" variant="quiet" iconName="arrowLeft" onPress={handleBack} />

      {drug && (
        <>
          <StyledHeader>
            <Title>{drug.brandName}</Title>
            {drug.genericName.toLowerCase() !== drug.brandName.toLowerCase() && (
              <Body>{drug.genericName}</Body>
            )}
            <Small>{drugFacts(drug)}</Small>
          </StyledHeader>
          {ready && <CabinetForm key={drug.id} drug={drug} />}
        </>
      )}

      {state.status === 'loading' && <Skeleton label="Cargando la ficha" rows={4} height={60} />}

      {state.status === 'error' && (
        <Card iconName="warning" title="No se pudo cargar la ficha" text={ERROR_TEXT[state.error]}>
          <Button label="Reintentar" onPress={retry} />
        </Card>
      )}

      {state.status === 'not-found' && (
        <Card
          iconName="search"
          title="Esta ficha no está disponible"
          text="Puede que openFDA la haya retirado o que el enlace esté incompleto."
        >
          <Button label="Buscar otro medicamento" onPress={() => router.replace('/')} />
        </Card>
      )}

      {state.status === 'success' && (
        <>
          {state.drug.boxedWarning.length > 0 && (
            <Notice tone="expired" title="Advertencia más grave de la FDA">
              <LabelBlocks blocks={state.drug.boxedWarning} />
            </Notice>
          )}
          <StyledSections>
            <Heading>Ficha oficial</Heading>
            <Small>Texto original en inglés, publicado por el fabricante a través de openFDA.</Small>
            {state.drug.sections.map((section, index) => (
              <Accordion key={section.key} title={section.title} defaultOpen={index === 0}>
                <LabelBlocks blocks={section.blocks} />
              </Accordion>
            ))}
          </StyledSections>
          <Small>
            Información de referencia: puede no coincidir con el producto que se vende en tu país y
            no reemplaza la opinión de un profesional de la salud.
          </Small>
        </>
      )}
    </Screen>
  );
};

export default DrugScreen;
