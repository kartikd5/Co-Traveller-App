import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { UserTabParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';

type ProfileNavProp = NativeStackNavigationProp<
UserTabParamList,
  'Profile'
>;

const ProfileScreen = () => {
  const navigation = useNavigation<ProfileNavProp>();

  return(
    <>
      <Text>Profile Screen</Text>
    </>
  );
};

export default ProfileScreen;