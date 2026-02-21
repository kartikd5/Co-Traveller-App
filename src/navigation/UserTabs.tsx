import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { UserTabParamList } from './types';
import ExploreScreen from '../screens/ExploreScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Tab = createBottomTabNavigator<UserTabParamList>();

const UserTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default UserTabs;
