import { useState } from 'react';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import Screen from '../../components/Screen/Screen';
import SearchBar from '../../components/SearchBar/SearchBar';
import SearchItem from '../../components/SearchItem/SearchItem';
import Skeleton from '../../components/Skeleton/Skeleton';
import { Body, Small, Strong, Title } from '../../components/Typography/Typography';
import { useCabinet } from '../../context/cabinet.context';
import { MIN_QUERY, useDrugSearch } from '../../hooks/useDrugSearch';
import { ERROR_TEXT, plural, resultDetail } from '../../lib/copy';
import { StyledHeader, StyledList, StyledSuggestion, StyledSuggestions, StyledSuggestionText } from './styles';

const SUGGESTIONS = ['Ibuprofeno', 'Paracetamol', 'Loratadina', 'Omeprazol', 'Amoxicilina'];

const SearchScreen = () => {
  const [searchValue, setSearchValue] = useState('');
  const { items } = useCabinet();
  const search = useDrugSearch(searchValue);
  const term = searchValue.trim();

  return (
    <Screen>
      <StyledHeader>
        <Title>¿Qué medicamento tienes a mano?</Title>
        <Body>Consulta su ficha oficial y guárdalo en tu botiquín para saber cuándo vence.</Body>
      </StyledHeader>

      <SearchBar value={searchValue} onChangeSearchValue={setSearchValue} />

      {search.status === 'idle' &&
        (term.length > 0 ? (
          <Small>Escribe al menos {MIN_QUERY} letras.</Small>
        ) : (
          <StyledList>
            <Strong>Prueba con uno de estos</Strong>
            <StyledSuggestions>
              {SUGGESTIONS.map((name) => (
                <StyledSuggestion key={name} role="button" onPress={() => setSearchValue(name)}>
                  <StyledSuggestionText>{name}</StyledSuggestionText>
                </StyledSuggestion>
              ))}
            </StyledSuggestions>
          </StyledList>
        ))}

      {search.status === 'loading' && <Skeleton label="Buscando medicamentos" />}

      {search.status === 'error' && search.error && (
        <Card iconName="warning" title="No se pudo buscar" text={ERROR_TEXT[search.error]}>
          <Button label="Reintentar" onPress={search.retry} />
        </Card>
      )}

      {search.status === 'success' && search.results.length === 0 && (
        <Card
          iconName="search"
          title={`Sin resultados para «${term}»`}
          text="La base de datos es de Estados Unidos y algunas marcas no aparecen. Prueba con el ingrediente activo que figura en la caja."
        />
      )}

      {search.status === 'success' && search.results.length > 0 && (
        <StyledList>
          <Small role="status" aria-live="polite">
            {plural(search.total, 'ficha encontrada', 'fichas encontradas')}
            {search.translatedTo && ` para «${search.translatedTo}», su nombre en Estados Unidos`}
          </Small>
          <StyledList>
            {search.results.map((drug) => (
              <SearchItem
                key={drug.id}
                drug={drug}
                detail={resultDetail(drug)}
                saved={items.some(({ id }) => id === drug.id)}
              />
            ))}
          </StyledList>
          {search.more === 'error' && (
            <Small role="alert">No pudimos cargar más resultados. Inténtalo de nuevo.</Small>
          )}
          {search.hasMore && (
            <Button
              variant="secondary"
              label={search.more === 'loading' ? 'Cargando…' : 'Ver más resultados'}
              disabled={search.more === 'loading'}
              onPress={search.loadMore}
            />
          )}
        </StyledList>
      )}
    </Screen>
  );
};

export default SearchScreen;
