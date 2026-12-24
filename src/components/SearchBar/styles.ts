import styled from 'styled-components/native';
import Touchable from '../Touchable/Touchable';

export const StyledSearchContainer = styled.View<{ $focused: boolean }>`
  min-height: 56px;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding: 0 6px 0 18px;
  border-radius: 28px;
  border-width: 2px;
  border-color: ${({ $focused, theme }) =>
    $focused ? theme.colors.action : theme.colors.control};
  background-color: ${({ theme }) => theme.colors.surface};
`;

/* El foco se marca en el contenedor, que es el campo que se ve. */
export const StyledSearchInput = styled.TextInput`
  flex: 1;
  min-width: 0;
  min-height: 48px;
  padding: 0 4px;
  font-family: ${({ theme }) => theme.fonts.regular};
  font-size: 17px;
  color: ${({ theme }) => theme.colors.text};
  outline-width: 0;
`;

export const StyledClear = styled(Touchable)`
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 22px;
`;
