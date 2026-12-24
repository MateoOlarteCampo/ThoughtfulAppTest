import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyledBar, StyledBrand } from '../../components/TabBar/styles';
import { TabButton } from '../../components/TabBar/TabBar';
import { useCabinet } from '../../context/cabinet.context';
import { countNeedingAttention } from '../../lib/cabinet';
import { WIDE } from '../../theme/theme';

const TabsLayout = () => {
  const wide = useWindowDimensions().width >= WIDE;
  const { bottom } = useSafeAreaInsets();
  const { items } = useCabinet();

  const bar = (
    <TabList key="bar" asChild>
      <StyledBar role="navigation" $wide={wide} $bottom={bottom}>
        {wide && <StyledBrand>Botiquín</StyledBrand>}
        <TabTrigger name="buscar" href="/" asChild>
          <TabButton label="Buscar" iconName="search" wide={wide} />
        </TabTrigger>
        <TabTrigger name="botiquin" href="/botiquin" asChild>
          <TabButton
            label="Mi botiquín"
            iconName="cabinet"
            wide={wide}
            badge={countNeedingAttention(items)}
          />
        </TabTrigger>
      </StyledBar>
    </TabList>
  );
  const slot = <TabSlot key="slot" />;

  return <Tabs>{wide ? [bar, slot] : [slot, bar]}</Tabs>;
};

export default TabsLayout;
