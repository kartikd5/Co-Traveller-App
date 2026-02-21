import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AnonymousTabParamList } from './types';
import DashboardScreen from '../screens/DashboardScreen';
import ExploreScreen from '../screens/ExploreScreen';

const Tab = createBottomTabNavigator<AnonymousTabParamList>();

const AnonymousTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
    </Tab.Navigator>
  );
};

export default AnonymousTabs;
