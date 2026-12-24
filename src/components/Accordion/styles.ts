import styled from 'styled-components/native';
import Touchable from '../Touchable/Touchable';

export const StyledContainer = styled.View`
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const StyledHeader = styled(Touchable)`
  min-height: 60px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
`;

export const StyledTitle = styled.Text`
  flex: 1;
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 18px;
  line-height: 26px;
  color: ${({ theme }) => theme.colors.text};
`;

export const StyledContent = styled.View`
  padding: 4px 0 24px;
`;
