import { useLocalSearchParams } from 'expo-router';
import DrugScreen from '../../screens/DrugScreen/DrugScreen';

const DrugRoute = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DrugScreen id={id} />;
};

export default DrugRoute;
