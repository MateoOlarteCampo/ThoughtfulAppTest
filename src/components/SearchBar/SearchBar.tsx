import { ComponentRef, useRef, useState } from 'react';
import { TextInput } from 'react-native';
import { useTheme } from 'styled-components/native';
import Icon from '../Icon/Icon';
import { StyledClear, StyledSearchContainer, StyledSearchInput } from './styles';

interface ISearchBar {
  value: string;
  onChangeSearchValue: (searchParam: string) => void;
}

const SearchBar = ({ value, onChangeSearchValue }: ISearchBar) => {
  const { colors } = useTheme();
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);

  const handleClear = () => {
    onChangeSearchValue('');
    input.current?.focus();
  };

  return (
    <StyledSearchContainer $focused={focused}>
      <Icon iconName="search" color={colors.accent} />
      <StyledSearchInput
        ref={input}
        aria-label="Buscar medicamento por nombre"
        placeholder="Nombre o ingrediente"
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeSearchValue}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        maxLength={80}
      />
      {value.length > 0 && (
        <StyledClear role="button" aria-label="Borrar búsqueda" onPress={handleClear}>
          <Icon iconName="close" size={20} color={colors.text} />
        </StyledClear>
      )}
    </StyledSearchContainer>
  );
};

export default SearchBar;
