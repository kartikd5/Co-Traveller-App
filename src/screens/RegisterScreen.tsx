import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';

type RegisterNavProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Register'
>;

const RegisterScreen = () => {
  const navigation = useNavigation<RegisterNavProp>();

  return(
    <>
      <Text>Register Screen</Text>
    </>
  );
};

export default RegisterScreen;