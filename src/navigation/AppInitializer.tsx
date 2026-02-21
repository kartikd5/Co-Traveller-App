import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import AuthGate from './AuthGate';

const AppInitializer = () => {
  const [isChecking, setIsChecking] = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  useEffect(() => {
    const checkOnboarding = async () => {
      const value = await AsyncStorage.getItem('hasSeenOnboarding');
      setHasSeenOnboarding(!!value);
      setIsChecking(false);
    };

    checkOnboarding();
  }, []);

  if (isChecking) {
    return <SplashScreen />;
  }

  if (!hasSeenOnboarding) {
    return (
      <OnboardingScreen
        onFinish={() => setHasSeenOnboarding(true)}
      />
    );
  }

  return <AuthGate />;
};

export default AppInitializer;
