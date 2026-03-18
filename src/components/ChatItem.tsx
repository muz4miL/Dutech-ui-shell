/**
 * ChatItem — a single row in the Messages chat list.
 * Translates the web flex items-center gap-4 py-4 border-b pattern.
 */
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Users } from 'lucide-react-native';

export type Chat = {
  id: number;
  name: string;
  avatar: string;
  message: string;
  timestamp: string;
  unread: number;
  isOnline?: boolean;
  isGroup?: boolean;
  isTeacher?: boolean;
};

type Props = { chat: Chat };

export function ChatItem({ chat }: Props) {
  return (
    <TouchableOpacity
      style={[styles.row, chat.unread > 0 && styles.rowUnread]}
      activeOpacity={0.7}
    >
      {/* ── Avatar ─────────────────────────────────────────────────────── */}
      <View style={styles.avatarWrapper}>
        <Image source={{ uri: chat.avatar }} style={styles.avatar} />
        {chat.isOnline && !chat.isGroup && (
          <View style={styles.onlineDot} />
        )}
        {chat.isGroup && (
          <View style={styles.groupBadge}>
            <Users size={10} color="#ffffff" strokeWidth={2.5} />
          </View>
        )}
      </View>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[styles.name, chat.unread > 0 && styles.nameBold]}
            numberOfLines={1}
          >
            {chat.name}
          </Text>
          <Text
            style={[styles.time, chat.unread > 0 && styles.timeUnread]}
          >
            {chat.timestamp}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text
            style={[styles.preview, chat.unread > 0 && styles.previewBold]}
            numberOfLines={1}
          >
            {chat.message}
          </Text>
          {chat.unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{chat.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    gap: 12,
  },
  rowUnread: {
    backgroundColor: 'rgba(248,250,252,0.5)',
  },
  avatarWrapper: { position: 'relative' },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10b981',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  groupBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#4f46e5',
    borderWidth: 2,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, minWidth: 0 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
    flex: 1,
  },
  nameBold: { fontWeight: '700', color: '#0f172a' },
  time: { fontSize: 11, color: '#94a3b8', flexShrink: 0 },
  timeUnread: { color: '#4f46e5', fontWeight: '600' },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  preview: {
    fontSize: 13,
    color: '#94a3b8',
    flex: 1,
    marginRight: 8,
  },
  previewBold: { color: '#475569', fontWeight: '500' },
  badge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
  },
});
