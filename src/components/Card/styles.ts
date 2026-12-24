import styled from 'styled-components/native';

export const StyledContainer = styled.View`
  gap: 8px;
  padding: 24px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const StyledActions = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
`;
