import { router } from 'expo-router';
import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants';
import { useFlowStore } from '../store/flowStore';

export default function HomeScreen() {
  const {
    loadProgress,
    isLoading,
    currentStep,
    isCompleted,
    hasRestoredProgress,
    resetFlow,
  } = useFlowStore();

  useEffect(() => {
    loadProgress();
  }, []);

  const handleStart = () => {
    router.push('/flow/1');
  };

  const handleResume = () => {
    router.push(`/flow/${currentStep}`);
  };

  const handleViewSummary = () => {
    router.push('/summary');
  };

  const handleReset = async () => {
    await resetFlow();
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.loadingText}>Restoring your progress…</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.heroArea}>
        <View style={styles.logoMark}>
          <Text style={styles.logoEmoji}>⚡</Text>
        </View>
        <Text style={styles.appName}>HealthFlow</Text>
        <Text style={styles.tagline}>
          Your personalized wellness journey, built step by step.
        </Text>
      </View>

      {/* Decorative blobs */}
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />

      {/* Action area */}
      <View style={styles.actions}>
        {isCompleted ? (
          <>
            <View style={styles.completedBadge}>
              <Text style={styles.completedBadgeText}>✓ Profile Complete</Text>
            </View>
            <TouchableOpacity style={styles.primaryBtn} onPress={handleViewSummary}>
              <Text style={styles.primaryBtnText}>View My Summary</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={handleReset}>
              <Text style={styles.secondaryBtnText}>Start Over</Text>
            </TouchableOpacity>
          </>
        ) : hasRestoredProgress && currentStep > 1 ? (
          <>
            <View style={styles.resumeCard}>
              <Text style={styles.resumeTitle}>Welcome back! 👋</Text>
              <Text style={styles.resumeSubtitle}>
                You were on step {currentStep}. Continue where you left off.
              </Text>
            </View>
            <TouchableOpacity style={styles.primaryBtn} onPress={handleResume}>
              <Text style={styles.primaryBtnText}>Resume Journey</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={handleReset}>
              <Text style={styles.secondaryBtnText}>Start Fresh</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.featureList}>
              {[
                { emoji: '🎯', text: '4–5 personalized steps' },
                { emoji: '⚡', text: 'Smart conditional flow' },
                { emoji: '☁️', text: 'Progress saved automatically' },
              ].map((f) => (
                <View key={f.text} style={styles.featureRow}>
                  <Text style={styles.featureEmoji}>{f.emoji}</Text>
                  <Text style={styles.featureText}>{f.text}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.primaryBtn} onPress={handleStart}>
              <Text style={styles.primaryBtnText}>Begin Your Journey →</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loadingText: {
    color: COLORS.textMuted,
    fontSize: 15,
  },
  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 16,
    zIndex: 1,
  },
  logoMark: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.accentGlow,
    borderWidth: 1.5,
    borderColor: COLORS.accent + '66',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logoEmoji: {
    fontSize: 36,
  },
  appName: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 24,
  },
  blobTop: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: COLORS.accent + '18',
  },
  blobBottom: {
    position: 'absolute',
    bottom: 200,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.teal + '10',
  },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 12,
    zIndex: 1,
  },
  primaryBtn: {
    height: 56,
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  resumeCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: 6,
  },
  resumeTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  resumeSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  completedBadge: {
    alignSelf: 'center',
    backgroundColor: COLORS.success + '22',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.success + '44',
  },
  completedBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.success,
  },
  featureList: {
    gap: 10,
    marginBottom: 8,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureEmoji: {
    fontSize: 20,
    width: 28,
    textAlign: 'center',
  },
  featureText: {
    fontSize: 15,
    color: COLORS.textMuted,
  },
});
