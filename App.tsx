/**
 * App.tsx — React Native entry point.
 *
 * Previously a React Web file (web DOM + Tailwind CSS).
 * Now the root of a React Native / Expo app with:
 *   - NativeWind v4 for Tailwind-based styling
 *   - React Navigation (Bottom Tabs + Native Stack)
 *   - expo-blur / expo-linear-gradient for neo-glassmorphism effects
 *
 * The original web screens have been migrated to src/screens/*.
 * Reusable UI primitives live in src/components/*.
 * Navigation wiring lives in src/navigation/*.
 *
 * Web → React Native key translations used across this project:
 *   <div>              → <View>
 *   <p> / <h1>        → <Text>
 *   <button>          → <TouchableOpacity> / <Pressable>
 *   <img>             → <Image>
 *   <input>           → <TextInput>
 *   overflow-x-auto   → <ScrollView horizontal>
 *   backdrop-blur-*   → <BlurView> from expo-blur
 *   bg-gradient-to-br → <LinearGradient> from expo-linear-gradient
 *   CSS animation     → Animated API / react-native-reanimated
 *   position: fixed   → position: 'absolute' + zIndex
 *   className=""      → NativeWind className (same Tailwind tokens)
 */
import './global.css'; // NativeWind v4 requires this CSS entrypoint
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { TabNavigator } from './src/navigation/TabNavigator';

export default function App() {
  return (
    /**
     * GestureHandlerRootView is required at the root when using
     * react-native-gesture-handler (a peer dep of React Navigation).
     * It is the RN equivalent of having gesture event listeners on
     * the root <div> in web.
     */
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/**
       * SafeAreaProvider makes safe-area insets (notch, home indicator, etc.)
       * available via useSafeAreaInsets() throughout the tree — replacing the
       * web env(safe-area-inset-top) CSS env variables.
       */}
      <SafeAreaProvider>
        {/**
         * NavigationContainer holds the navigation state and links the
         * navigator tree to the app. Equivalent to a client-side router in web.
         */}
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>

        {/**
         * StatusBar is rendered outside NavigationContainer so it applies
         * globally. On iOS it controls the carrier/time bar style.
         */}
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
