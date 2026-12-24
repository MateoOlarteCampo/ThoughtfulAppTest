import styled from 'styled-components/native';
import Touchable from '../Touchable/Touchable';
import type { ButtonVariant } from './Button';

export const StyledButton = styled(Touchable)<{ $variant: ButtonVariant }>`
  min-height: 48px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  gap: 8px;
  padding: 10px ${({ $variant }) => ($variant === 'quiet' ? 8 : 20)}px;
  border-radius: 14px;
  border-width: ${({ $variant }) => ($variant === 'secondary' ? 1 : 0)}px;
  border-color: ${({ theme }) => theme.colors.control};
  background-color: ${({ $variant, theme }) =>
    $variant === 'primary' ? theme.colors.action : 'transparent'};
`;

export const StyledLabel = styled.Text<{ $variant: ButtonVariant }>`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 16px;
  line-height: 24px;
  color: ${({ $variant, theme }) =>
    $variant === 'primary' ? theme.colors.onAction : theme.colors.action};
`;
