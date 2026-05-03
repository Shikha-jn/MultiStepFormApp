import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useFlowStore } from '../../store/flowStore';
import { ActivityLevel } from '../../types';
import { COLORS } from '../../constants';
import { OptionCard, NavButtons, SectionTitle } from '../ui';

const ACTIVITY_OPTIONS: {
  value: ActivityLevel;
  label: string;
  emoji: string;
  sublabel: string;
}[] = [
  {
    value: 'sedentary',
    label: 'Sedentary',
    emoji: '🛋️',
    sublabel: 'Little or no exercise',
  },
  {
    value: 'lightly_active',
    label: 'Lightly Active',
    emoji: '🚶',
    sublabel: 'Light exercise 1–3 days/week',
  },
  {
    value: 'moderately_active',
    label: 'Moderately Active',
    emoji: '🏋️',
    sublabel: 'Moderate exercise 3–5 days/week',
  },
  {
    value: 'very_active',
    label: 'Very Active',
    emoji: '⚡',
    sublabel: 'Hard exercise 6–7 days/week',
  },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step3Activity({ onNext, onBack }: Props) {
  const { flowData, updateFlowData, isSaving } = useFlowStore();
  const [error, setError] = useState('');

  const handleSelect = (val: ActivityLevel) => {
    updateFlowData({ activityLevel: val });
    setError('');
  };

  const handleNext = () => {
    if (!flowData.activityLevel) {
      setError('Please select your activity level.');
      return;
    }
    onNext();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <SectionTitle
          badge="Step 3"
          title="How active are you?"
          subtitle="Be honest — we'll calibrate your plan accordingly."
        />

        <View style={styles.options}>
          {ACTIVITY_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              sublabel={opt.sublabel}
              emoji={opt.emoji}
              selected={flowData.activityLevel === opt.value}
              onPress={() => handleSelect(opt.value)}
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      <NavButtons
        onNext={handleNext}
        onBack={onBack}
        nextDisabled={!flowData.activityLevel}
        isSaving={isSaving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 24 },
  options: { gap: 4 },
  errorText: { color: COLORS.error, fontSize: 13, marginTop: 8, textAlign: 'center' },
});
