import { Link } from 'expo-router';
import { useTheme } from 'styled-components/native';
import type { DrugSummary } from '../../lib/openfda';
import Icon from '../Icon/Icon';
import { Small, Strong } from '../Typography/Typography';
import { StyledSaved, StyledSavedText, StyledSearchItemContainer, StyledTexts } from './styles';

interface ISearchItemProps {
  drug: DrugSummary;
  detail: string;
  saved?: boolean;
}

const SearchItem = ({ drug, detail, saved = false }: ISearchItemProps) => {
  const { colors } = useTheme();
  const repeatsName = drug.genericName.toLowerCase() === drug.brandName.toLowerCase();

  return (
    <Link href={{ pathname: '/medicamento/[id]', params: { id: drug.id } }} asChild>
      <StyledSearchItemContainer>
        <StyledTexts>
          <Strong>{drug.brandName}</Strong>
          {!repeatsName && drug.genericName !== '' && (
            <Small numberOfLines={2}>{drug.genericName}</Small>
          )}
          <Small>{detail}</Small>
          {saved && (
            <StyledSaved>
              <Icon iconName="check" size={16} color={colors.ok} />
              <StyledSavedText>En tu botiquín</StyledSavedText>
            </StyledSaved>
          )}
        </StyledTexts>
        <Icon iconName="chevronRight" size={20} color={colors.muted} />
      </StyledSearchItemContainer>
    </Link>
  );
};

export default SearchItem;
