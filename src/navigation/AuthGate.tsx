import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { setAuthenticated } from '../features/auth/authSlice';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import SplashScreen from '../screens/SplashScreen';
import { getToken } from '../services/secureStorage';
import UserTabs from './UserTabs';
import AnonymousTabs from './AnonymousTabs';

const AuthGate = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    const restoreSession = async () => {
      const token = await getToken();
      dispatch(setAuthenticated(!!token));
    };

    restoreSession();
  }, [dispatch]);

  if (isLoading) {
    return <SplashScreen />;
  }

  return isAuthenticated ? <UserTabs /> : <AnonymousTabs />;
};

export default AuthGate;
