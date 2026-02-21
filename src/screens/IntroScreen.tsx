import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';

type IntroNavProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Intro'
>;

const IntroScreen = () => {
  const navigation = useNavigation<IntroNavProp>();

  return(
    <>
      <Text>Intro Screen</Text>
    </>
  );
};

export default IntroScreen;