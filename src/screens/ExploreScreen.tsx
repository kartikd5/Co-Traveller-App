import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AnonymousTabParamList, UserTabParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';

type ExploreNavProp = NativeStackNavigationProp<
AnonymousTabParamList | UserTabParamList,
  'Explore'
>;

const ExploreScreen = () => {
  const navigation = useNavigation<ExploreNavProp>();

  return(
    <>
      <Text>Explore Screen</Text>
    </>
  );
};

export default ExploreScreen;