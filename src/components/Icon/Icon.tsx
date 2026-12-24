import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { icons } from '../../../assets/icons/icons_list';
import { IIconProps } from './types';

/** Siempre decorativo: el texto o la etiqueta accesible lo pone quien lo usa. */
const Icon = ({ iconName, color, size = 24 }: IIconProps) => (
  <View aria-hidden style={{ width: size, height: size }}>
    <SvgXml
      width={size}
      height={size}
      xml={`<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[iconName]}</svg>`}
    />
  </View>
);

export default Icon;
