import React, { useState } from 'react';
import { View, Text, Dimensions, Button } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const slides = [
  { id: 1, title: 'Discover Trips' },
  { id: 2, title: 'Connect with Travelers' },
  { id: 3, title: 'Share Experiences' },
];

const OnboardingScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [index, setIndex] = useState(0);

  const handleFinish = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    onFinish();
  };

  return (
    <View style={{ flex: 1 }}>
      <Carousel
        width={width}
        height={400}
        data={slides}
        onSnapToItem={setIndex}
        renderItem={({ item }) => (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 24 }}>{item.title}</Text>
          </View>
        )}
      />

      <View style={{ padding: 20 }}>
        {index === slides.length - 1 ? (
          <Button title="Get Started" onPress={handleFinish} />
        ) : (
          <Button title="Skip" onPress={handleFinish} />
        )}
      </View>
    </View>
  );
};

export default OnboardingScreen;
