import styled from 'styled-components/native';
import { Small } from '../Typography/Typography';

export const StyledForm = styled.View`
  gap: 12px;
  padding: 20px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const StyledRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
`;

export const StyledField = styled.View`
  flex: 1;
  min-width: 130px;
  gap: 6px;
`;

export const StyledLabel = styled.Text`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 14px;
  line-height: 20px;
  color: ${({ theme }) => theme.colors.text};
`;

/* El borde grueso de color reemplaza al contorno de foco del navegador. */
export const StyledInput = styled.TextInput<{ $focused: boolean; $invalid: boolean }>`
  width: 100%;
  min-height: 48px;
  padding: 0 12px;
  border-radius: 12px;
  border-width: 2px;
  border-color: ${({ $focused, $invalid, theme }) =>
    $invalid ? theme.colors.expired : $focused ? theme.colors.action : theme.colors.control};
  font-family: ${({ theme }) => theme.fonts.regular};
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.surface};
  outline-width: 0;
`;

export const StyledError = styled(Small)`
  color: ${({ theme }) => theme.colors.expired};
`;

export const StyledActions = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const StyledSaved = styled(Small)`
  color: ${({ theme }) => theme.colors.text};
`;
