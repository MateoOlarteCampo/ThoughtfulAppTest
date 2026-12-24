import { ReactNode, useState } from 'react';
import { useTheme } from 'styled-components/native';
import Icon from '../Icon/Icon';
import { StyledContainer, StyledContent, StyledHeader, StyledTitle } from './styles';

interface IAccordion {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

const Accordion = ({ title, defaultOpen = false, children }: IAccordion) => {
  const { colors } = useTheme();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <StyledContainer>
      <StyledHeader role="button" aria-expanded={open} onPress={() => setOpen(!open)}>
        <StyledTitle>{title}</StyledTitle>
        <Icon iconName={open ? 'chevronDown' : 'chevronRight'} size={20} color={colors.muted} />
      </StyledHeader>
      {open && <StyledContent>{children}</StyledContent>}
    </StyledContainer>
  );
};

export default Accordion;
