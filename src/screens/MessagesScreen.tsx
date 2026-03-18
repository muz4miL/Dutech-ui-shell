/**
 * MessagesScreen
 *
 * Key translations:
 *  <input type="text">     → <TextInput>
 *  Filter pill buttons     → TouchableOpacity array (state-driven active style)
 *  Chat list               → <FlatList> (better perf than ScrollView for lists)
 *  Empty state             → conditional render when filteredChats is empty
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MessageCircle } from 'lucide-react-native';
import { ChatItem, type Chat } from '../components/ChatItem';

// ── Static data ──────────────────────────────────────────────────────────────

const CHATS: Chat[] = [
  {
    id: 1,
    name: 'Dr. Sarah Ahmed',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    message: 'Your assignment has been graded. Great work on the algorithms section!',
    timestamp: '10:42 AM',
    unread: 2,
    isOnline: true,
    isTeacher: true,
  },
  {
    id: 2,
    name: 'Hassan Khan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    message: 'Are we still meeting at the library at 3 PM for the study session?',
    timestamp: '9:15 AM',
    unread: 0,
    isOnline: true,
    isTeacher: false,
  },
  {
    id: 3,
    name: 'MERN Stack Masters',
    avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop',
    message: 'Ayesha: I just pushed the latest changes to the repo. Please review!',
    timestamp: 'Yesterday',
    unread: 5,
    isOnline: false,
    isGroup: true,
  },
  {
    id: 4,
    name: 'Prof. Jamaluddin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    message: 'The midterm exam will cover chapters 1-5. Please prepare accordingly.',
    timestamp: 'Yesterday',
    unread: 0,
    isOnline: false,
    isTeacher: true,
  },
  {
    id: 5,
    name: 'Ayesha Malik',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    message: 'Thanks for helping me with the React hooks yesterday! 🙏',
    timestamp: 'Mon',
    unread: 0,
    isOnline: false,
    isTeacher: false,
  },
  {
    id: 6,
    name: 'Algo Exam Prep',
    avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
    message: 'Bilal: Can someone explain dynamic programming one more time?',
    timestamp: 'Sun',
    unread: 0,
    isOnline: false,
    isGroup: true,
  },
  {
    id: 7,
    name: 'Bilal Raza',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    message: "Sent you the notes from today's lecture. Check your email!",
    timestamp: 'Sun',
    unread: 1,
    isOnline: true,
    isTeacher: false,
  },
];

const FILTERS = ['All', 'Unread', 'Teachers', 'Study Groups'] as const;
type Filter = (typeof FILTERS)[number];

// ── Component ────────────────────────────────────────────────────────────────

export function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChats = CHATS.filter((chat) => {
    // Text search
    const matchesSearch =
      searchQuery === '' ||
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.message.toLowerCase().includes(searchQuery.toLowerCase());

    // Tab filter
    const matchesFilter =
      activeFilter === 'All'
        ? true
        : activeFilter === 'Unread'
        ? chat.unread > 0
        : activeFilter === 'Teachers'
        ? chat.isTeacher === true
        : chat.isGroup === true;

    return matchesSearch && matchesFilter;
  });

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Messages</Text>

        {/* Search bar — TextInput replaces <input type="text"> */}
        <View style={styles.searchBar}>
          {/* Magnifier icon via unicode — keeps SVG dependency minimal */}
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages…"
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
        </View>

        {/* Filter pills */}
        <View style={styles.filterScroll}>
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.pill, activeFilter === f && styles.pillActive]}
              onPress={() => setActiveFilter(f)}
              activeOpacity={0.75}
            >
              <Text style={[styles.pillText, activeFilter === f && styles.pillTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── Chat list ──────────────────────────────────────────────────── */}
      {filteredChats.length > 0 ? (
        <FlatList
          data={filteredChats}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ChatItem chat={item} />}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        // Empty state
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <MessageCircle size={32} color="#94a3b8" strokeWidth={1.5} />
          </View>
          <Text style={styles.emptyText}>No messages found</Text>
        </View>
      )}
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },

  // Header
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  pageTitle: { fontSize: 28, fontWeight: '700', color: '#0f172a', marginTop: 16, marginBottom: 16 },

  // Search bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 9999,
    paddingHorizontal: 16,
    marginBottom: 12,
    height: 46,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0f172a',
  },

  // Filter pills
  filterScroll: { flexDirection: 'row', gap: 8, flexWrap: 'nowrap' },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  pillActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  pillText: { fontSize: 13, fontWeight: '500', color: '#475569' },
  pillTextActive: { color: '#ffffff' },

  // Empty state
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 120 },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyText: { fontSize: 14, color: '#64748b' },
});
