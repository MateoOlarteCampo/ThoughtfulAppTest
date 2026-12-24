import styled from 'styled-components/native';
import type { ExpiryStatus } from '../../lib/expiry';

export const StyledHeader = styled.View`
  gap: 8px;
`;

export const StyledGroup = styled.View`
  gap: 12px;
`;

export const StyledGroupHeader = styled.View`
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
`;

export const StyledGroupTitle = styled.Text<{ $status: ExpiryStatus }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  line-height: 26px;
  color: ${({ $status, theme }) => ($status === 'unknown' ? theme.colors.text : theme.colors[$status])};
`;

export const StyledCount = styled.Text`
  font-family: ${({ theme }) => theme.fonts.regular};
  font-size: 16px;
  line-height: 26px;
  color: ${({ theme }) => theme.colors.muted};
`;

export const StyledList = styled.View`
  gap: 8px;
`;
