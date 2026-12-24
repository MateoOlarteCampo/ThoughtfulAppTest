import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { useTheme } from 'styled-components/native';
import type { IconName } from '../../../assets/icons/icons_list';
import Icon from '../Icon/Icon';
import type Touchable from '../Touchable/Touchable';
import { StyledBadge, StyledBadgeText, StyledTab, StyledTabLabel } from './styles';

interface ITabButton
  extends Omit<TabTriggerSlotProps, 'ref'>,
    Pick<ComponentProps<typeof Touchable>, 'ref'> {
  label: string;
  iconName: IconName;
  wide: boolean;
  badge?: number;
}

export const TabButton = ({
  label,
  iconName,
  wide,
  badge = 0,
  isFocused,
  // TabTrigger inyecta su propio estilo de fila, que rompería el diseño en móvil.
  style: _style,
  ...props
}: ITabButton) => {
  const { colors } = useTheme();
  // Solo existe en web, por eso no está en los tipos de React Native.
  const current: object = { 'aria-current': isFocused ? 'page' : undefined };
  return (
    <StyledTab
      {...props}
      {...current}
      role="link"
      aria-label={badge > 0 ? `${label}, ${badge} por revisar` : label}
      $focused={Boolean(isFocused)}
      $wide={wide}
    >
      <Icon iconName={iconName} size={22} color={isFocused ? colors.action : colors.muted} />
      <StyledTabLabel $focused={Boolean(isFocused)}>{label}</StyledTabLabel>
      {badge > 0 && (
        <StyledBadge $wide={wide}>
          <StyledBadgeText>{badge}</StyledBadgeText>
        </StyledBadge>
      )}
    </StyledTab>
  );
};
