import styled from 'styled-components/native';

export type NoticeTone = 'expired' | 'soon';

export const StyledNotice = styled.View<{ $tone: NoticeTone }>`
  flex-direction: row;
  gap: 12px;
  padding: 16px;
  border-radius: 16px;
  background-color: ${({ $tone, theme }) => theme.colors[`${$tone}Tint`]};
`;

export const StyledContent = styled.View`
  flex: 1;
  gap: 8px;
`;

export const StyledTitle = styled.Text<{ $tone: NoticeTone }>`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 16px;
  line-height: 24px;
  color: ${({ $tone, theme }) => theme.colors[$tone]};
`;
