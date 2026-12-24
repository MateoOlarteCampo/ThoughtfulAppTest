import type { PressableProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import type { IconName } from '../../../assets/icons/icons_list';
import Icon from '../Icon/Icon';
import { StyledButton, StyledLabel } from './styles';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet';

interface IButton extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  variant?: ButtonVariant;
  iconName?: IconName;
}

const Button = ({ label, variant = 'primary', iconName, ...props }: IButton) => {
  const { colors } = useTheme();
  return (
    <StyledButton role="button" $variant={variant} {...props}>
      {iconName && (
        <Icon
          iconName={iconName}
          size={20}
          color={variant === 'primary' ? colors.onAction : colors.action}
        />
      )}
      <StyledLabel $variant={variant}>{label}</StyledLabel>
    </StyledButton>
  );
};

export default Button;
