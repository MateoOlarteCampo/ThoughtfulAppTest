import styled from 'styled-components/native';
import Touchable from '../Touchable/Touchable';

export const StyledSearchItemContainer = styled(Touchable)`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const StyledTexts = styled.View`
  flex: 1;
  gap: 2px;
`;

export const StyledSaved = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
`;

export const StyledSavedText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 14px;
  line-height: 20px;
  color: ${({ theme }) => theme.colors.ok};
`;
