import styled from 'styled-components/native';
import Touchable from '../Touchable/Touchable';

export const StyledBar = styled.View<{ $wide: boolean; $bottom: number }>`
  flex-direction: row;
  align-items: center;
  justify-content: ${({ $wide }) => ($wide ? 'flex-start' : 'space-around')};
  gap: 8px;
  padding: ${({ $wide, $bottom }) => ($wide ? '12px 24px' : `6px 12px ${$bottom + 6}px`)};
  border-color: ${({ theme }) => theme.colors.border};
  border-top-width: ${({ $wide }) => ($wide ? 0 : 1)}px;
  border-bottom-width: ${({ $wide }) => ($wide ? 1 : 0)}px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const StyledBrand = styled.Text`
  margin-right: auto;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  line-height: 28px;
  color: ${({ theme }) => theme.colors.action};
`;

export const StyledTab = styled(Touchable)<{ $focused: boolean; $wide: boolean }>`
  min-height: 48px;
  flex: ${({ $wide }) => ($wide ? '0 0 auto' : '1 1 0%')};
  flex-direction: ${({ $wide }) => ($wide ? 'row' : 'column')};
  align-items: center;
  justify-content: center;
  gap: ${({ $wide }) => ($wide ? 8 : 2)}px;
  padding: ${({ $wide }) => ($wide ? '8px 16px' : '4px 8px')};
  border-radius: 14px;
  background-color: ${({ $focused, $wide, theme }) =>
    $focused && $wide ? theme.colors.tint : 'transparent'};
`;

export const StyledTabLabel = styled.Text<{ $focused: boolean }>`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 14px;
  line-height: 20px;
  color: ${({ $focused, theme }) => ($focused ? theme.colors.action : theme.colors.muted)};
`;

export const StyledBadge = styled.View<{ $wide: boolean }>`
  position: ${({ $wide }) => ($wide ? 'relative' : 'absolute')};
  top: 0;
  left: ${({ $wide }) => ($wide ? '0' : '50%')};
  margin-left: ${({ $wide }) => ($wide ? 0 : 8)}px;
  min-width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.expired};
`;

export const StyledBadgeText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.semibold};
  font-size: 12px;
  line-height: 16px;
  color: ${({ theme }) => theme.colors.surface};
`;
