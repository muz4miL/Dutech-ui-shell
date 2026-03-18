/**
 * PostCard — a discussion post card for the Community feed.
 * Renders author info, tag pill, post body, and interaction buttons.
 */
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MessageSquare } from 'lucide-react-native';

type Post = {
  id: number;
  author: { name: string; avatar: string; role: string };
  timestamp: string;
  tag: { label: string; bgColor: string; textColor: string };
  content: string;
  upvotes: number;
  comments: number;
  shares: number;
};

type Props = { post: Post };

export function PostCard({ post }: Props) {
  return (
    <View style={styles.card}>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <View style={styles.authorRow}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
            {post.author.role === 'Professor' && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓</Text>
              </View>
            )}
          </View>
          <View>
            <Text style={styles.authorName}>{post.author.name}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.timestamp}>{post.timestamp}</Text>
              <Text style={styles.dot}>•</Text>
              <Text style={styles.role}>{post.author.role}</Text>
            </View>
          </View>
        </View>

        {/* Tag pill */}
        <View style={[styles.tag, { backgroundColor: post.tag.bgColor }]}>
          <Text style={[styles.tagText, { color: post.tag.textColor }]}>
            {post.tag.label}
          </Text>
        </View>
      </View>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <Text style={styles.body}>{post.content}</Text>

      {/* ── Interaction row ───────────────────────────────────────────────── */}
      <View style={styles.interactions}>
        {/* Upvote */}
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <Text style={styles.upvoteIcon}>▲</Text>
          <Text style={styles.actionCount}>{post.upvotes}</Text>
        </TouchableOpacity>

        {/* Comments */}
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <MessageSquare size={16} color="#94a3b8" strokeWidth={2} />
          <Text style={styles.actionCount}>{post.comments}</Text>
        </TouchableOpacity>

        {/* Shares */}
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <Text style={styles.shareIcon}>⤴</Text>
          <Text style={styles.actionCount}>{post.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatarWrapper: { position: 'relative' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#f1f5f9',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedText: { fontSize: 8, color: '#ffffff' },
  authorName: { fontSize: 13, fontWeight: '600', color: '#0f172a' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timestamp: { fontSize: 11, color: '#94a3b8' },
  dot: { fontSize: 11, color: '#cbd5e1' },
  role: { fontSize: 11, color: '#4f46e5' },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  tagText: { fontSize: 11, fontWeight: '500' },
  body: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  interactions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  action: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  upvoteIcon: { fontSize: 14, color: '#94a3b8' },
  shareIcon: { fontSize: 16, color: '#94a3b8' },
  actionCount: { fontSize: 11, fontWeight: '500', color: '#94a3b8' },
});
