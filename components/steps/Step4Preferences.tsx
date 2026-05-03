import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useFlowStore } from '../../store/flowStore';
import { DietPreference, WorkoutTime } from '../../types';
import { COLORS } from '../../constants';
import { OptionCard, NavButtons, SectionTitle } from '../ui';

const DIET_OPTIONS: { value: DietPreference; label: string; emoji: string }[] = [
  { value: 'no_preference', label: 'No Preference', emoji: '🍽️' },
  { value: 'vegetarian', label: 'Vegetarian', emoji: '🥦' },
  { value: 'vegan', label: 'Vegan', emoji: '🌱' },
  { value: 'keto', label: 'Keto', emoji: '🥑' },
  { value: 'paleo', label: 'Paleo', emoji: '🍖' },
  { value: 'gluten_free', label: 'Gluten Free', emoji: '🌾' },
];

const TIME_OPTIONS: { value: WorkoutTime; label: string; emoji: string; sublabel: string }[] = [
  { value: 'morning', label: 'Morning', emoji: '🌅', sublabel: '6 AM – 12 PM' },
  { value: 'afternoon', label: 'Afternoon', emoji: '☀️', sublabel: '12 PM – 5 PM' },
  { value: 'evening', label: 'Evening', emoji: '🌆', sublabel: '5 PM – 9 PM' },
  { value: 'flexible', label: 'Flexible', emoji: '🔄', sublabel: 'Whenever I can' },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step4Preferences({ onNext, onBack }: Props) {
  const { flowData, updateFlowData, isSaving } = useFlowStore();
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!flowData.dietPreference || !flowData.workoutTime) {
      setError('Please complete both sections to continue.');
      return;
    }
    onNext();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <SectionTitle
          badge="Step 4"
          title="Your Preferences"
          subtitle="Tell us how you like to eat and when you like to move."
        />

        <Text style={styles.sectionLabel}>🍴 Diet Preference</Text>
        <View style={styles.options}>
          {DIET_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              emoji={opt.emoji}
              selected={flowData.dietPreference === opt.value}
              onPress={() => {
                updateFlowData({ dietPreference: opt.value });
                setError('');
              }}
            />
          ))}
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 16 }]}>⏰ Preferred Workout Time</Text>
        <View style={styles.options}>
          {TIME_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              sublabel={opt.sublabel}
              emoji={opt.emoji}
              selected={flowData.workoutTime === opt.value}
              onPress={() => {
                updateFlowData({ workoutTime: opt.value });
                setError('');
              }}
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      <NavButtons
        onNext={handleNext}
        onBack={onBack}
        nextDisabled={!flowData.dietPreference || !flowData.workoutTime}
        isSaving={isSaving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 24 },
  options: { gap: 4 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDim,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  errorText: { color: COLORS.error, fontSize: 13, marginTop: 8, textAlign: 'center' },
});
