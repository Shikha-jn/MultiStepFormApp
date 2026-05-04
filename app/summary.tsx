import { router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants';
import { useFlowStore } from '../store/flowStore';

const LABEL_MAPS: Record<string, Record<string, string>> = {
  ageRange: {
    '13-17': '13–17 (Teen)',
    '18-24': '18–24 (Young Adult)',
    '25-34': '25–34 (Prime Time)',
    '35-44': '35–44 (Peak Performance)',
    '45-54': '45–54 (Wisdom Years)',
    '55+': '55+ (Golden Era)',
  },
  goal: {
    lose_weight: '🔥 Lose Weight',
    build_muscle: '💪 Build Muscle',
    improve_endurance: '🏃 Improve Endurance',
    mental_wellness: '🧘 Mental Wellness',
    general_fitness: '⚡ General Fitness',
  },
  activityLevel: {
    sedentary: '🛋️ Sedentary',
    lightly_active: '🚶 Lightly Active',
    moderately_active: '🏋️ Moderately Active',
    very_active: '⚡ Very Active',
  },
  dietPreference: {
    no_preference: '🍽️ No Preference',
    vegetarian: '🥦 Vegetarian',
    vegan: '🌱 Vegan',
    keto: '🥑 Keto',
    paleo: '🍖 Paleo',
    gluten_free: '🌾 Gluten Free',
  },
  workoutTime: {
    morning: '🌅 Morning',
    afternoon: '☀️ Afternoon',
    evening: '🌆 Evening',
    flexible: '🔄 Flexible',
  },
  medicalCondition: {
    none: '✅ None',
    heart_condition: '❤️ Heart Condition',
    diabetes: '🩸 Diabetes',
    joint_problems: '🦴 Joint Problems',
    hypertension: '💊 Hypertension',
    other: '📋 Other',
  },
};

interface SummaryRowProps {
  label: string;
  value: string;
  onEdit: () => void;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value, onEdit }) => (
  <View style={styles.summaryRow}>
    <View style={styles.summaryRowContent}>
      <Text style={styles.summaryRowLabel}>{label}</Text>
      <Text style={styles.summaryRowValue}>{value}</Text>
    </View>
    <TouchableOpacity onPress={onEdit} style={styles.editBtn}>
      <Text style={styles.editBtnText}>Edit</Text>
    </TouchableOpacity>
  </View>
);

export default function SummaryScreen() {
  const { flowData, showConditionalStep, resetFlow, completeFlow,updateFlowData, isSaving, } = useFlowStore();

  const handleEdit = (step: number) => {
    router.push(`/flow/${step}`);
  };

  const handleStartOver = async () => {
    debugger
    // await resetFlow();
    await completeFlow();
    router.replace('/');
  };

  const medConditionsLabel =
    flowData.medicalConditions
      .map((c) => LABEL_MAPS.medicalCondition[c] ?? c)
      .join(', ') || '—';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.successBadge}>
            <Text style={styles.successEmoji}>🎉</Text>
          </View>
          <Text style={styles.headerTitle}>Your Profile</Text>
          <Text style={styles.headerSubtitle}>
            Here's everything we know about you. Tap "Edit" to change any answer.
          </Text>
        </View>

        {/* Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Personal Info</Text>
          <SummaryRow
            label="Age Range"
            value={LABEL_MAPS.ageRange[flowData.ageRange ?? ''] ?? '—'}
            onEdit={() => handleEdit(1)}
          />
          <SummaryRow
            label="Primary Goal"
            value={LABEL_MAPS.goal[flowData.goal ?? ''] ?? '—'}
            onEdit={() => handleEdit(2)}
          />
          <SummaryRow
            label="Activity Level"
            value={LABEL_MAPS.activityLevel[flowData.activityLevel ?? ''] ?? '—'}
            onEdit={() => handleEdit(3)}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Preferences</Text>
          <SummaryRow
            label="Diet"
            value={LABEL_MAPS.dietPreference[flowData.dietPreference ?? ''] ?? '—'}
            onEdit={() => handleEdit(4)}
          />
          <SummaryRow
            label="Workout Time"
            value={LABEL_MAPS.workoutTime[flowData.workoutTime ?? ''] ?? '—'}
            onEdit={() => handleEdit(4)}
          />
        </View>

        {showConditionalStep() && (
          <View style={styles.card}>
            <View style={styles.conditionalBadge}>
              <Text style={styles.conditionalBadgeText}>Conditional Step</Text>
            </View>
            <Text style={styles.cardTitle}>Health Info</Text>
            <SummaryRow
              label="Conditions"
              value={medConditionsLabel}
              onEdit={() => handleEdit(5)}
            />
            {flowData.medicalNotes ? (
              <View style={styles.notesRow}>
                <Text style={styles.summaryRowLabel}>Notes</Text>
                <Text style={styles.notesValue}>{flowData.medicalNotes}</Text>
              </View>
            ) : null}
          </View>
        )}

        {/* CTA */}
        <TouchableOpacity style={styles.startOverBtn} onPress={handleStartOver}>
          <Text style={styles.startOverText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 48,
    gap: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  successBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.success + '22',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.success + '44',
  },
  successEmoji: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    gap: 4,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textDim,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  summaryRowContent: {
    flex: 1,
    gap: 3,
  },
  summaryRowLabel: {
    fontSize: 12,
    color: COLORS.textDim,
    fontWeight: '600',
  },
  summaryRowValue: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  editBtnText: {
    fontSize: 13,
    color: COLORS.accentLight,
    fontWeight: '600',
  },
  conditionalBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.gold + '22',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.gold + '44',
    marginBottom: 4,
  },
  conditionalBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.goldLight,
    letterSpacing: 0.5,
  },
  notesRow: {
    paddingVertical: 12,
    gap: 6,
  },
  notesValue: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  startOverBtn: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  startOverText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
});
