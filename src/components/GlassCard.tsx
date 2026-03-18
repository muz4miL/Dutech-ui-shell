/**
 * GlassCard — a frosted-glass card using expo-blur.
 *
 * On iOS the BlurView provides a true backdrop blur.
 * On Android (where BlurView is limited) we fall back to a
 * semi-transparent white overlay so the card still reads well.
 *
 * Usage:
 *   <GlassCard className="p-4 rounded-2xl">…children…</GlassCard>
 */
import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';

type Props = {
  children: React.ReactNode;
  /** Additional style to layer on top of the card */
  style?: object;
  /** Blur intensity (0-100), default 60 */
  intensity?: number;
};

export function GlassCard({ children, style, intensity = 60 }: Props) {
  if (Platform.OS === 'ios') {
    return (
      <BlurView intensity={intensity} tint="light" style={[styles.card, style]}>
        {children}
      </BlurView>
    );
  }

  // Android fallback — semi-opaque white panel
  return (
    <View style={[styles.card, styles.androidFallback, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  androidFallback: {
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
});
