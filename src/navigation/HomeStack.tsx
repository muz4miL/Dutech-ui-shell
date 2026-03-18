/**
 * HomeStack — stack navigator nested inside the "Home" bottom tab.
 * Allows navigating from Dashboard → Assessment without hiding the tab bar
 * logic; the tab bar is hidden in the Assessment screen via tabBarStyle.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardScreen } from '../screens/DashboardScreen';
import { AssessmentScreen } from '../screens/AssessmentScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Assessment" component={AssessmentScreen} />
    </Stack.Navigator>
  );
}
