import { ReactNode } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WIDE } from '../../theme/theme';
import { StyledColumn, StyledScroll } from './styles';

/** Página con desplazamiento y una columna centrada de ancho cómodo para leer. */
const Screen = ({ children }: { children: ReactNode }) => {
  const { top, bottom } = useSafeAreaInsets();
  const wide = useWindowDimensions().width >= WIDE;

  return (
    <StyledScroll
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{
        paddingTop: wide ? 48 : top + 24,
        paddingBottom: bottom + 48,
        paddingHorizontal: 20,
      }}
    >
      <StyledColumn role="main">{children}</StyledColumn>
    </StyledScroll>
  );
};

export default Screen;
