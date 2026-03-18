/**
 * StudyGroupCard — horizontal-scroll card in the Community screen.
 * Shows group name, active member count, and overlapping avatar stack.
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';

type Props = {
  name: string;
  members: number;
  avatars: string[];
};

export function StudyGroupCard({ name, members, avatars }: Props) {
  const extraCount = members - avatars.length;

  // Animate-ping replacement for the "active" indicator dot
  const pingScale = useRef(new Animated.Value(1)).current;
  const pingOpacity = useRef(new Animated.Value(0.6)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pingScale, { toValue: 2, duration: 800, useNativeDriver: true }),
          Animated.timing(pingOpacity, { toValue: 0, duration: 800, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(pingScale, { toValue: 1, duration: 0, useNativeDriver: true }),
          Animated.timing(pingOpacity, { toValue: 0.6, duration: 0, useNativeDriver: true }),
        ]),
        Animated.delay(300),
      ])
    ).start();
  }, [pingScale, pingOpacity]);

  return (
    <View style={styles.card}>
      {/* Group name */}
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>

      {/* Online indicator + member count */}
      <View style={styles.activeRow}>
        <View style={styles.pingContainer}>
          {/* Outer ping ring — animated scale + fade */}
          <Animated.View
            style={[
              styles.pingRing,
              { transform: [{ scale: pingScale }], opacity: pingOpacity },
            ]}
          />
          {/* Inner solid dot */}
          <View style={styles.pingInner} />
        </View>
        <Text style={styles.memberCount}>{members} active</Text>
      </View>

      {/* Overlapping avatar stack */}
      <View style={styles.avatarStack}>
        {avatars.map((uri, i) => (
          <Image
            key={i}
            source={{ uri }}
            style={[styles.avatar, { marginLeft: i > 0 ? -8 : 0, zIndex: avatars.length - i }]}
          />
        ))}
        {extraCount > 0 && (
          <View style={[styles.extraBadge, { marginLeft: -8 }]}>
            <Text style={styles.extraText}>+{extraCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 192,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  activeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  pingContainer: {
    width: 10,
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pingRing: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#34d399',
  },
  pingInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  memberCount: {
    fontSize: 11,
    color: '#64748b',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  extraBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
    borderWidth: 2,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  extraText: {
    fontSize: 10,
    color: '#64748b',
    fontWeight: '500',
  },
});
