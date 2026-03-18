/**
 * AssessmentScreen
 *
 * Key web → RN translations:
 *  Countdown timer         → setInterval inside useEffect (same)
 *  Audio progress bar      → Animated.Value width
 *  Recording pulse rings   → Animated looping scale + opacity
 *  Waveform bars           → array of Views with random heights
 *  MCQ options             → TouchableOpacity + state
 *  Fixed footer button     → View stuck at bottom via flex layout
 */
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Mic, Play, Volume2, CheckCircle2 } from 'lucide-react-native';
import type { AssessmentScreenProps } from '../navigation/types';

// ── Static data ──────────────────────────────────────────────────────────────

const OPTIONS = [
  'The quick brown fox jumps over the lazy dog.',
  'A journey of a thousand miles begins with a single step.',
  'To be or not to be, that is the question.',
  'All that glitters is not gold.',
];

// Pre-computed waveform bar heights so they don't re-randomise on each render
const WAVEFORM_HEIGHTS = Array.from({ length: 20 }, () =>
  Math.floor(Math.random() * 24 + 4)
);

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ── Component ────────────────────────────────────────────────────────────────

export function AssessmentScreen({ navigation }: AssessmentScreenProps) {
  const insets = useSafeAreaInsets();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);     // 0-100
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59);

  // ── Animations ──────────────────────────────────────────────────────────
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseScale1 = useRef(new Animated.Value(1)).current;
  const pulseOpacity1 = useRef(new Animated.Value(0.5)).current;
  const pulseScale2 = useRef(new Animated.Value(1)).current;
  const pulseOpacity2 = useRef(new Animated.Value(0.5)).current;

  // Countdown
  useEffect(() => {
    const id = setInterval(
      () => setTimeLeft((t) => (t > 0 ? t - 1 : 0)),
      1000
    );
    return () => clearInterval(id);
  }, []);

  // Audio progress simulation
  useEffect(() => {
    if (isPlaying && progress < 100) {
      const id = setInterval(
        () => setProgress((p) => Math.min(p + 1, 100)),
        100
      );
      return () => clearInterval(id);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }
  }, [isPlaying, progress]);

  // Sync animated width with progress state
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 100,
      useNativeDriver: false,
    }).start();
  }, [progress, progressAnim]);

  // Recording pulse rings
  useEffect(() => {
    if (!isRecording) return;

    const pulse = (scale: Animated.Value, opacity: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(scale, { toValue: 1.6, duration: 1000, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0, duration: 1000, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(scale, { toValue: 1, duration: 0, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0.5, duration: 0, useNativeDriver: true }),
          ]),
        ])
      );

    const a1 = pulse(pulseScale1, pulseOpacity1, 0);
    const a2 = pulse(pulseScale2, pulseOpacity2, 500);
    a1.start();
    a2.start();

    return () => {
      a1.stop();
      a2.stop();
      pulseScale1.setValue(1);
      pulseOpacity1.setValue(0.5);
      pulseScale2.setValue(1);
      pulseOpacity2.setValue(0.5);
    };
  }, [isRecording, pulseOpacity1, pulseOpacity2, pulseScale1, pulseScale2]);

  const isUrgent = timeLeft < 60;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <ChevronLeft size={24} color="#334155" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>English Proficiency Test</Text>
        <Text style={[styles.timer, isUrgent && styles.timerUrgent]}>
          {formatTime(timeLeft)}
        </Text>
      </View>

      {/* ── Scrollable body ────────────────────────────────────────────── */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>Question 3 of 10</Text>
            <Text style={styles.progressLabel}>30%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '30%' }]} />
          </View>
        </View>

        {/* Voice assessment section */}
        <View style={styles.voiceSection}>
          <View style={styles.voiceHeader}>
            <Volume2 size={18} color="#4f46e5" strokeWidth={2} />
            <Text style={styles.voiceTitle}>Listen & Respond</Text>
          </View>
          <Text style={styles.voiceSubtitle}>
            Listen to the audio carefully, then record your response.
          </Text>

          {/* Audio player */}
          <View style={styles.audioPlayer}>
            <TouchableOpacity
              style={styles.playBtn}
              activeOpacity={0.8}
              onPress={() => {
                if (!isPlaying) setProgress(0);
                setIsPlaying(!isPlaying);
              }}
            >
              {isPlaying ? (
                <View style={styles.pauseIcon}>
                  <View style={styles.pauseBar} />
                  <View style={styles.pauseBar} />
                </View>
              ) : (
                <Play size={16} color="#ffffff" fill="#ffffff" />
              )}
            </TouchableOpacity>

            <View style={styles.audioTrack}>
              <View style={styles.audioTrackBg}>
                <Animated.View
                  style={[
                    styles.audioTrackFill,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%'],
                      }),
                    },
                  ]}
                />
              </View>
            </View>
            <Text style={styles.audioDuration}>0:30</Text>
          </View>

          {/* Microphone button */}
          <View style={styles.micWrapper}>
            <TouchableOpacity
              onPress={() => setIsRecording(!isRecording)}
              activeOpacity={0.85}
            >
              {/* Pulse rings */}
              {isRecording && (
                <>
                  <Animated.View
                    style={[
                      styles.pulseRing,
                      { backgroundColor: '#ef4444' },
                      { transform: [{ scale: pulseScale1 }], opacity: pulseOpacity1 },
                    ]}
                  />
                  <Animated.View
                    style={[
                      styles.pulseRing,
                      { backgroundColor: '#ef4444' },
                      { transform: [{ scale: pulseScale2 }], opacity: pulseOpacity2 },
                    ]}
                  />
                </>
              )}
              <View
                style={[
                  styles.micBtn,
                  { backgroundColor: isRecording ? '#ef4444' : '#4f46e5' },
                ]}
              >
                <Mic size={36} color="#ffffff" strokeWidth={2} />
              </View>
            </TouchableOpacity>

            <Text style={[styles.micLabel, isRecording && styles.micLabelRecording]}>
              {isRecording ? 'Recording…' : 'Tap to record'}
            </Text>

            {/* Waveform bars */}
            {isRecording && (
              <View style={styles.waveform}>
                {WAVEFORM_HEIGHTS.map((h, i) => (
                  <View key={i} style={[styles.waveBar, { height: h }]} />
                ))}
              </View>
            )}
          </View>
        </View>

        {/* MCQ section */}
        <View style={styles.mcqSection}>
          <Text style={styles.mcqQuestion}>
            Which sentence best describes the main idea of the passage?
          </Text>
          {OPTIONS.map((opt, i) => {
            const selected = selectedOption === i;
            return (
              <TouchableOpacity
                key={i}
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => setSelectedOption(i)}
                activeOpacity={0.75}
              >
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && (
                    <CheckCircle2 size={14} color="#ffffff" strokeWidth={2.5} />
                  )}
                </View>
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={styles.submitBtn}
          activeOpacity={0.85}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.submitBtnText}>Submit Assessment & Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a', flex: 1, textAlign: 'center' },
  timer: { fontSize: 16, fontWeight: '700', color: '#ef4444', minWidth: 52, textAlign: 'right' },
  timerUrgent: { color: '#dc2626' },

  // Body
  body: { flex: 1, paddingHorizontal: 20 },

  // Progress
  progressSection: { marginTop: 24, marginBottom: 24 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 12, color: '#64748b' },
  progressTrack: { height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#4f46e5', borderRadius: 4 },

  // Voice section
  voiceSection: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  voiceHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  voiceTitle: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  voiceSubtitle: { fontSize: 13, color: '#64748b', marginBottom: 20, lineHeight: 20 },

  // Audio player
  audioPlayer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
    shadowColor: '#1e293b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseIcon: { flexDirection: 'row', gap: 3 },
  pauseBar: { width: 4, height: 14, backgroundColor: '#ffffff', borderRadius: 2 },
  audioTrack: { flex: 1 },
  audioTrackBg: { height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' },
  audioTrackFill: { height: '100%', backgroundColor: '#4f46e5', borderRadius: 4 },
  audioDuration: { fontSize: 11, color: '#64748b' },

  // Microphone
  micWrapper: { alignItems: 'center' },
  micBtn: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  pulseRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  micLabel: { marginTop: 16, fontSize: 13, fontWeight: '500', color: '#64748b' },
  micLabelRecording: { color: '#ef4444' },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 16,
    height: 32,
  },
  waveBar: {
    width: 4,
    backgroundColor: '#f87171',
    borderRadius: 2,
  },

  // MCQ
  mcqSection: { gap: 12 },
  mcqQuestion: { fontSize: 15, fontWeight: '600', color: '#1e293b', lineHeight: 22, marginBottom: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#f1f5f9',
    backgroundColor: '#ffffff',
  },
  optionSelected: { borderColor: '#4f46e5', backgroundColor: '#eef2ff' },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  radioSelected: { borderColor: '#4f46e5', backgroundColor: '#4f46e5' },
  optionText: { fontSize: 13, color: '#475569', flex: 1, lineHeight: 20 },
  optionTextSelected: { color: '#1e1b4b', fontWeight: '500' },

  // Footer
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  submitBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitBtnText: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
});
