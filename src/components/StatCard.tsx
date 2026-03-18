/**
 * StatCard — quick-stat tile used in the Dashboard stats row.
 * Translates the web flex-shrink-0 w-32 bg-white rounded-2xl p-4 card.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  label: string;
  value: string;
  /** Tailwind-style colour token mapped to a hex for the value text */
  valueColor: string;
};

export function StatCard({ label, value, valueColor }: Props) {
  return (
    <View style={styles.card}>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 128,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    // Card shadow
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
});
