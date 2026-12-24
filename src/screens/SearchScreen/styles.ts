import styled from 'styled-components/native';
import Touchable from '../../components/Touchable/Touchable';

export const StyledHeader = styled.View`
  gap: 8px;
`;

export const StyledList = styled.View`
  gap: 8px;
`;

export const StyledSuggestions = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
`;

export const StyledSuggestion = styled(Touchable)`
  min-height: 44px;
  justify-content: center;
  padding: 8px 16px;
  border-radius: 22px;
  background-color: ${({ theme }) => theme.colors.tint};
`;

export const StyledSuggestionText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 15px;
  line-height: 22px;
  color: ${({ theme }) => theme.colors.text};
`;
