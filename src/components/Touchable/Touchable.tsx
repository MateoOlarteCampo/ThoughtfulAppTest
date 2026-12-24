import type { ComponentProps } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';

interface ITouchable extends Omit<ComponentProps<typeof Pressable>, 'style'> {
  style?: StyleProp<ViewStyle>;
}

/** Pressable con respuesta visual común al pasar el cursor, presionar y deshabilitar. */
const Touchable = ({ style, disabled, ...props }: ITouchable) => (
  <Pressable
    disabled={disabled}
    style={(state) => {
      const { pressed, hovered } = state as { pressed: boolean; hovered?: boolean };
      return [style, { opacity: disabled ? 0.6 : pressed ? 0.7 : hovered ? 0.88 : 1 }];
    }}
    {...props}
  />
);

export default Touchable;
