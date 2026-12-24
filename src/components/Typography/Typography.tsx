import styled from 'styled-components/native';

/** react-native-web lo usa para elegir h1, h2…; los tipos de React Native no lo incluyen. */
export const headingLevel = (level: number): object => ({ role: 'heading', 'aria-level': level });

export const Title = styled.Text.attrs(headingLevel(1))`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 32px;
  line-height: 38px;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Heading = styled.Text.attrs(headingLevel(2))`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  line-height: 26px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Strong = styled.Text`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Body = styled.Text`
  font-family: ${({ theme }) => theme.fonts.regular};
  font-size: 16px;
  line-height: 25px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Small = styled.Text`
  font-family: ${({ theme }) => theme.fonts.regular};
  font-size: 14px;
  line-height: 20px;
  color: ${({ theme }) => theme.colors.muted};
`;
