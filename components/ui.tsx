import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import { COLORS } from '../constants';

// ─── OptionCard ────────────────────────────────────────────────────────────────
interface OptionCardProps {
  label: string;
  sublabel?: string;
  emoji?: string;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  label,
  sublabel,
  emoji,
  selected,
  onPress,
  style,
}) => (
  <TouchableOpacity
    style={[styles.optionCard, selected && styles.optionCardSelected, style]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.optionCardInner}>
      {emoji ? <Text style={styles.optionEmoji}>{emoji}</Text> : null}
      <View style={{ flex: 1 }}>
        <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
          {label}
        </Text>
        {sublabel ? (
          <Text style={styles.optionSublabel}>{sublabel}</Text>
        ) : null}
      </View>
      <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
        {selected && <View style={styles.radioInner} />}
      </View>
    </View>
  </TouchableOpacity>
);

// ─── MultiSelectCard ───────────────────────────────────────────────────────────
interface MultiSelectCardProps {
  label: string;
  emoji?: string;
  selected: boolean;
  onPress: () => void;
}

export const MultiSelectCard: React.FC<MultiSelectCardProps> = ({
  label,
  emoji,
  selected,
  onPress,
}) => (
  <TouchableOpacity
    style={[styles.multiCard, selected && styles.multiCardSelected]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    {emoji ? <Text style={styles.multiEmoji}>{emoji}</Text> : null}
    <Text style={[styles.multiLabel, selected && styles.multiLabelSelected]}>{label}</Text>
    {selected && (
      <View style={styles.checkBadge}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
    )}
  </TouchableOpacity>
);

// ─── ProgressBar ───────────────────────────────────────────────────────────────
interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percent = (current / total) * 100;
  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.progressLabel}>
        Step {current} of {total}
      </Text>
    </View>
  );
};

// ─── StepDots ─────────────────────────────────────────────────────────────────
interface StepDotsProps {
  current: number;
  total: number;
}

export const StepDots: React.FC<StepDotsProps> = ({ current, total }) => (
  <View style={styles.dotsRow}>
    {Array.from({ length: total }).map((_, i) => (
      <View
        key={i}
        style={[
          styles.dot,
          i + 1 < current && styles.dotCompleted,
          i + 1 === current && styles.dotActive,
        ]}
      />
    ))}
  </View>
);

// ─── NavButtons ───────────────────────────────────────────────────────────────
interface NavButtonsProps {
  onNext: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
  isSaving?: boolean;
}

export const NavButtons: React.FC<NavButtonsProps> = ({
  onNext,
  onBack,
  nextLabel = 'Continue',
  backLabel = 'Back',
  nextDisabled = false,
  isSaving = false,
}) => (
  <View style={styles.navRow}>
    {onBack ? (
      <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
        <Text style={styles.backBtnText}>{backLabel}</Text>
      </TouchableOpacity>
    ) : (
      <View style={{ flex: 1 }} />
    )}
    <TouchableOpacity
      style={[styles.nextBtn, nextDisabled && styles.nextBtnDisabled]}
      onPress={onNext}
      disabled={nextDisabled || isSaving}
      activeOpacity={0.8}
    >
      <Text style={styles.nextBtnText}>
        {isSaving ? 'Saving…' : nextLabel}
      </Text>
    </TouchableOpacity>
  </View>
);

// ─── SectionTitle ─────────────────────────────────────────────────────────────
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, badge }) => (
  <View style={styles.sectionHeader}>
    {badge ? (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{badge}</Text>
      </View>
    ) : null}
    <Text style={styles.sectionTitle}>{title}</Text>
    {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
  </View>
);

// ─── ErrorBanner ──────────────────────────────────────────────────────────────
interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onRetry, onDismiss }) => (
  <View style={styles.errorBanner}>
    <Text style={styles.errorText}>⚠ {message}</Text>
    <View style={styles.errorActions}>
      {onRetry && (
        <TouchableOpacity onPress={onRetry} style={styles.retryBtn}>
          <Text style={styles.retryBtnText}>Retry</Text>
        </TouchableOpacity>
      )}
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} style={styles.dismissBtn}>
          <Text style={styles.dismissBtnText}>Dismiss</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // OptionCard
  optionCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: 12,
    overflow: 'hidden',
  },
  optionCardSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentGlow,
  },
  optionCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  optionEmoji: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  optionLabelSelected: {
    color: COLORS.text,
  },
  optionSublabel: {
    fontSize: 13,
    color: COLORS.textDim,
    marginTop: 2,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.accent,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
  },

  // MultiSelectCard
  multiCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: 14,
    alignItems: 'center',
    position: 'relative',
    margin: 4,
    minWidth: '44%',
    flex: 1,
  },
  multiCardSelected: {
    borderColor: COLORS.teal,
    backgroundColor: '#14B8A611',
  },
  multiEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  multiLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  multiLabelSelected: {
    color: COLORS.tealLight,
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '700',
  },

  // ProgressBar
  progressContainer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    gap: 8,
  },
  progressTrack: {
    height: 4,
    backgroundColor: COLORS.bgElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  progressLabel: {
    fontSize: 12,
    color: COLORS.textDim,
    textAlign: 'right',
  },

  // StepDots
  dotsRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.bgElevated,
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.accent,
  },
  dotCompleted: {
    backgroundColor: COLORS.accentLight,
  },

  // NavButtons
  navRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
  },
  backBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  nextBtn: {
    flex: 2,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  nextBtnDisabled: {
    opacity: 0.4,
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
  },

  // SectionTitle
  sectionHeader: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentGlow,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.accent + '55',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.accentLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 32,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 20,
  },

  // ErrorBanner
  errorBanner: {
    backgroundColor: '#EF444415',
    borderWidth: 1,
    borderColor: '#EF444433',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 24,
    marginBottom: 12,
    gap: 10,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: '500',
  },
  errorActions: {
    flexDirection: 'row',
    gap: 10,
  },
  retryBtn: {
    backgroundColor: COLORS.error,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  retryBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  dismissBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  dismissBtnText: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
});
