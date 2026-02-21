import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { useNavigation } from '@react-navigation/native';
import { Alert } from 'react-native';

export const useAuthGuard = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const navigation = useNavigation();

  const requireAuth = (onSuccess: () => void) => {
    if (isAuthenticated) {
      onSuccess();
    } else {
      Alert.alert(
        'Login Required',
        'Please login to continue.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Login',
            onPress: () => navigation.navigate('Login' as never),
          },
        ]
      );
    }
  };

  return { requireAuth };
};
