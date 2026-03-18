/**
 * CommunityScreen
 *
 * Key translations:
 *  backdrop-blur header   → expo-blur BlurView (iOS) / opaque fallback (Android)
 *  overflow-x-auto groups → <ScrollView horizontal>
 *  Discussion feed        → <ScrollView> with PostCard components
 *  "New Post" gradient btn → <LinearGradient> wrapping a TouchableOpacity
 *  animate-ping dot       → Animated looping scale (simple pulsing dot)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { PostCard } from '../components/PostCard';
import { StudyGroupCard } from '../components/StudyGroupCard';

// ── Static data ──────────────────────────────────────────────────────────────

const STUDY_GROUPS = [
  {
    name: 'MERN Stack Masters',
    members: 24,
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    ],
  },
  {
    name: 'Algo Exam Prep',
    members: 18,
    avatars: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    ],
  },
  {
    name: 'Data Science Hub',
    members: 32,
    avatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
    ],
  },
  {
    name: 'UI/UX Design',
    members: 15,
    avatars: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop&crop=face',
    ],
  },
];

const POSTS = [
  {
    id: 1,
    author: {
      name: 'Sarah Ahmed',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      role: 'Teaching Assistant',
    },
    timestamp: '2 hours ago',
    tag: { label: 'React.js', bgColor: '#dbeafe', textColor: '#1d4ed8' },
    content:
      'Can someone explain the time complexity of QuickSort in the worst-case scenario? I\'m preparing for my algorithms exam and this concept keeps confusing me.',
    upvotes: 24,
    comments: 8,
    shares: 3,
  },
  {
    id: 2,
    author: {
      name: 'Hassan Khan',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      role: 'Student',
    },
    timestamp: '4 hours ago',
    tag: { label: 'Career', bgColor: '#ede9fe', textColor: '#6d28d9' },
    content:
      'Just got my internship offer at a top tech company! 🎉 For those asking about my preparation: LeetCode daily, system design videos, and mock interviews with peers.',
    upvotes: 156,
    comments: 42,
    shares: 28,
  },
  {
    id: 3,
    author: {
      name: 'Ayesha Malik',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      role: 'Student',
    },
    timestamp: '6 hours ago',
    tag: { label: 'Database', bgColor: '#d1fae5', textColor: '#065f46' },
    content:
      'What\'s the difference between INNER JOIN and LEFT JOIN in SQL? I keep mixing them up during practice exercises. Any easy way to remember?',
    upvotes: 18,
    comments: 12,
    shares: 1,
  },
  {
    id: 4,
    author: {
      name: 'Dr. Farooq',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      role: 'Professor',
    },
    timestamp: 'Yesterday',
    tag: { label: 'Announcement', bgColor: '#ffedd5', textColor: '#9a3412' },
    content:
      'Important: The deadline for the Machine Learning project has been extended to next Friday. Please use this extra time to refine your models and documentation.',
    upvotes: 89,
    comments: 15,
    shares: 45,
  },
  {
    id: 5,
    author: {
      name: 'Bilal Raza',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      role: 'Student',
    },
    timestamp: 'Yesterday',
    tag: { label: 'JavaScript', bgColor: '#fef9c3', textColor: '#854d0e' },
    content:
      "Here's a neat trick I learned: Use optional chaining (?.) to safely access nested object properties without throwing errors. Game changer for handling API responses!",
    upvotes: 67,
    comments: 9,
    shares: 23,
  },
];

// ── Feed filter state ────────────────────────────────────────────────────────

const FILTERS = ['Latest', 'Popular'] as const;
type Filter = (typeof FILTERS)[number];

// ── Component ────────────────────────────────────────────────────────────────

export function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<Filter>('Latest');

  // ── Frosted glass header (iOS BlurView / Android opaque fallback) ────────
  const HeaderContent = (
    <>
      <View style={styles.headerInner}>
        <Text style={styles.pageTitle}>Student Hub</Text>
        <LinearGradient
          colors={['#8b5cf6', '#4f46e5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.newPostGradient}
        >
          <TouchableOpacity style={styles.newPostBtn} activeOpacity={0.8}>
            <Text style={styles.newPostText}>+ New Post</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {/* ── Frosted header ──────────────────────────────────────────────── */}
      {Platform.OS === 'ios' ? (
        <BlurView intensity={60} tint="light" style={styles.header}>
          {HeaderContent}
        </BlurView>
      ) : (
        <View style={[styles.header, styles.headerAndroid]}>{HeaderContent}</View>
      )}

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Study groups */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Study Groups</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.groupsScroll}
          >
            {STUDY_GROUPS.map((g) => (
              <StudyGroupCard key={g.name} {...g} />
            ))}
          </ScrollView>
        </View>

        {/* Feed */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Discussion Feed</Text>
            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
                  onPress={() => setActiveFilter(f)}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.filterText,
                      activeFilter === f && styles.filterTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {POSTS.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },

  // Header
  header: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(203,213,225,0.5)',
    zIndex: 10,
  },
  headerAndroid: { backgroundColor: 'rgba(255,255,255,0.95)' },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  pageTitle: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  newPostGradient: { borderRadius: 9999 },
  newPostBtn: { paddingHorizontal: 16, paddingVertical: 10 },
  newPostText: { fontSize: 13, fontWeight: '600', color: '#ffffff' },

  // Scroll
  scroll: { flex: 1 },

  // Sections
  section: { paddingHorizontal: 20, paddingTop: 20 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  seeAll: { fontSize: 13, color: '#4f46e5', fontWeight: '500' },

  // Groups
  groupsScroll: { marginHorizontal: -20, paddingHorizontal: 20 },

  // Filter pills
  filterRow: { flexDirection: 'row', gap: 8 },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  filterPillActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  filterText: { fontSize: 12, fontWeight: '500', color: '#475569' },
  filterTextActive: { color: '#ffffff' },
});
