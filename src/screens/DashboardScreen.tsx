/**
 * DashboardScreen
 *
 * Web → React Native translations used here:
 *  <div>              → <View>
 *  <p> / <h1>        → <Text>
 *  <button>          → <TouchableOpacity>
 *  <img>             → <Image>
 *  overflow-x-auto   → <ScrollView horizontal>
 *  bg-gradient-to-br → <LinearGradient>
 *  sticky top-0      → regular View (RN doesn't auto-scroll headers off screen)
 *  CSS transition    → Animated.Value
 */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell,
  Clock,
  BookOpen,
  FileText,
  Calendar,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react-native';
import type { DashboardScreenProps } from '../navigation/types';
import { StatCard } from '../components/StatCard';
import { ModuleCard } from '../components/ModuleCard';

// ── Static data ──────────────────────────────────────────────────────────────

const STATS = [
  { label: 'Attendance', value: '92%', color: '#10b981' },
  { label: 'Pending Fees', value: 'PKR 15k', color: '#ef4444' },
  { label: 'Pending HW', value: '4', color: '#4f46e5' },
];

const ACTIVITY = [
  {
    title: 'Assignment Submitted',
    subject: 'Data Structures',
    time: '2 hours ago',
    icon: CheckCircle2,
    iconColor: '#10b981',
    iconBg: '#ecfdf5',
  },
  {
    title: 'New Grade Posted',
    subject: 'Database Systems',
    time: 'Yesterday',
    icon: FileText,
    iconColor: '#3b82f6',
    iconBg: '#eff6ff',
  },
];

// ── Component ────────────────────────────────────────────────────────────────

export function DashboardScreen({ navigation }: DashboardScreenProps) {
  const insets = useSafeAreaInsets();

  // Mount animation — fade + slide up, same effect as the web version
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Named handler used by both the hero "Join Class" button and the
  // Examinations module card so navigation intent is defined once.
  const goToAssessment = () => navigation.navigate('Assessment');

  const modules = [
    { icon: <BookOpen size={24} color="#fff" strokeWidth={2} />, label: 'Courses & Materials', iconBg: '#3b82f6', onPress: () => {} },
    { icon: <FileText size={24} color="#fff" strokeWidth={2} />, label: 'Examinations & Results', iconBg: '#a855f7', onPress: goToAssessment },
    { icon: <Calendar size={24} color="#fff" strokeWidth={2} />, label: 'Leave Requests', iconBg: '#f97316', onPress: () => {} },
    { icon: <MessageSquare size={24} color="#fff" strokeWidth={2} />, label: 'Teacher Feedback', iconBg: '#14b8a6', onPress: () => {} },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.welcomeRow}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.welcomeSub}>Welcome back,</Text>
            <Text style={styles.welcomeName}>Ali!</Text>
          </View>
        </View>

        {/* Bell icon with unread dot */}
        <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
          <Bell size={24} color="#334155" strokeWidth={2} />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        {/* ── Hero card ──────────────────────────────────────────────────── */}
        <LinearGradient
          colors={['#4f46e5', '#6366f1', '#3b82f6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroMeta}>
            <Clock size={14} color="#c7d2fe" strokeWidth={2} />
            <Text style={styles.heroMetaText}>Starting in 15 mins</Text>
          </View>
          <Text style={styles.heroTitle}>Advanced Algorithms</Text>
          <Text style={styles.heroSub}>CS-301 • Dr. Sarah Ahmed</Text>
          <TouchableOpacity
            style={styles.joinBtn}
            activeOpacity={0.85}
            onPress={goToAssessment}
          >
            <Text style={styles.joinBtnText}>Join Class</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* ── Quick stats ─────────────────────────────────────────────────── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.statsScroll}
        >
          {STATS.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} valueColor={s.color} />
          ))}
        </ScrollView>

        {/* ── Module grid ─────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.grid}>
          {modules.map((m, i) => (
            <View key={i} style={styles.gridCell}>
              <ModuleCard
                icon={m.icon}
                label={m.label}
                iconBg={m.iconBg}
                onPress={m.onPress}
              />
            </View>
          ))}
        </View>

        {/* ── Recent activity ─────────────────────────────────────────────── */}
        <View style={styles.activityCard}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {ACTIVITY.map((item, i) => {
            const Icon = item.icon;
            return (
              <View key={i} style={[styles.activityRow, i < ACTIVITY.length - 1 && styles.activityRowBorder]}>
                <View style={[styles.activityIcon, { backgroundColor: item.iconBg }]}>
                  <Icon size={18} color={item.iconColor} strokeWidth={2} />
                </View>
                <View style={styles.activityBody}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activitySub}>{item.subject}</Text>
                </View>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
            );
          })}
        </View>
      </Animated.View>
    </ScrollView>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  welcomeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#e0e7ff',
  },
  welcomeSub: { fontSize: 12, color: '#64748b' },
  welcomeName: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  bellBtn: { padding: 8, borderRadius: 20, position: 'relative' },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ef4444',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  content: { paddingHorizontal: 20, paddingTop: 20, gap: 20 },
  heroCard: {
    borderRadius: 24,
    padding: 24,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  heroMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  heroMetaText: { fontSize: 13, color: '#c7d2fe' },
  heroTitle: { fontSize: 20, fontWeight: '700', color: '#ffffff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: '#c7d2fe', marginBottom: 20 },
  joinBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  joinBtnText: { fontSize: 15, fontWeight: '700', color: '#4f46e5' },
  statsScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCell: { width: '47%' },
  activityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 16,
  },
  activityRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  activityBody: { flex: 1 },
  activityTitle: { fontSize: 13, fontWeight: '600', color: '#1e293b' },
  activitySub: { fontSize: 11, color: '#64748b', marginTop: 2 },
  activityTime: { fontSize: 11, color: '#94a3b8', flexShrink: 0 },
});
