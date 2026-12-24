import type { ReactNode } from 'react';
import { useTheme } from 'styled-components/native';
import type { IconName } from '../../../assets/icons/icons_list';
import Icon from '../Icon/Icon';
import { Body, Heading } from '../Typography/Typography';
import { StyledActions, StyledContainer } from './styles';

interface ICard {
  iconName: IconName;
  title: string;
  text: string;
  children?: ReactNode;
}

/** Mensaje para cuando no hay contenido que mostrar: vacío, error o sin resultados. */
const Card = ({ iconName, title, text, children }: ICard) => {
  const { colors } = useTheme();
  return (
    <StyledContainer>
      <Icon iconName={iconName} size={32} color={colors.accent} />
      <Heading>{title}</Heading>
      <Body>{text}</Body>
      {children && <StyledActions>{children}</StyledActions>}
    </StyledContainer>
  );
};

export default Card;
