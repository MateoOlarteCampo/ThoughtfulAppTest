import styled from 'styled-components/native';

export const StyledScroll = styled.ScrollView`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const StyledColumn = styled.View`
  width: 100%;
  max-width: 680px;
  align-self: center;
  gap: 24px;
`;
