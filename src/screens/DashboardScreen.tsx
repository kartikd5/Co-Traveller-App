import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';

type DashboardNavProp = NativeStackNavigationProp<
  AppStackParamList,
  'Dashboard'
>;

const DashboardScreen = () => {
  const navigation = useNavigation<DashboardNavProp>();

  const openPost = () => {
    navigation.navigate('PostDetails', { postId: '123' });
  };

  return(
    <>
      <Text>Dashboard Screen</Text>
    </>
  );
};

export default DashboardScreen;