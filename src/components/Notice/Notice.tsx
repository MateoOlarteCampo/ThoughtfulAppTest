import type { ReactNode } from 'react';
import { useTheme } from 'styled-components/native';
import Icon from '../Icon/Icon';
import { NoticeTone, StyledContent, StyledNotice, StyledTitle } from './styles';

interface INotice {
  tone: NoticeTone;
  title: string;
  children?: ReactNode;
}

const Notice = ({ tone, title, children }: INotice) => {
  const { colors } = useTheme();
  return (
    <StyledNotice $tone={tone}>
      <Icon iconName="warning" color={colors[tone]} />
      <StyledContent>
        <StyledTitle $tone={tone}>{title}</StyledTitle>
        {children}
      </StyledContent>
    </StyledNotice>
  );
};

export default Notice;
