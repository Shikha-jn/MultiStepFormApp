import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useFlowStore } from '../../store/flowStore';
import { Goal } from '../../types';
import { COLORS } from '../../constants';
import { OptionCard, NavButtons, SectionTitle } from '../ui';

const GOAL_OPTIONS: { value: Goal; label: string; emoji: string; sublabel: string }[] = [
  {
    value: 'lose_weight',
    label: 'Lose Weight',
    emoji: '🔥',
    sublabel: 'Burn fat, feel lighter',
  },
  {
    value: 'build_muscle',
    label: 'Build Muscle',
    emoji: '💪',
    sublabel: 'Gain strength & definition',
  },
  {
    value: 'improve_endurance',
    label: 'Improve Endurance',
    emoji: '🏃',
    sublabel: 'Run farther, last longer',
  },
  {
    value: 'mental_wellness',
    label: 'Mental Wellness',
    emoji: '🧘',
    sublabel: 'Stress relief & balance',
  },
  {
    value: 'general_fitness',
    label: 'General Fitness',
    emoji: '⚡',
    sublabel: 'Stay active & healthy',
  },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Goal({ onNext, onBack }: Props) {
  const { flowData, updateFlowData, isSaving } = useFlowStore();
  const [error, setError] = useState('');

  const handleSelect = (val: Goal) => {
    updateFlowData({ goal: val });
    setError('');
  };

  const handleNext = () => {
    if (!flowData.goal) {
      setError('Please select a goal to continue.');
      return;
    }
    onNext();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <SectionTitle
          badge="Step 2"
          title="What's your main goal?"
          subtitle="We'll build your plan around this. You can always change it later."
        />

        <View style={styles.options}>
          {GOAL_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              sublabel={opt.sublabel}
              emoji={opt.emoji}
              selected={flowData.goal === opt.value}
              onPress={() => handleSelect(opt.value)}
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      <NavButtons
        onNext={handleNext}
        onBack={onBack}
        nextDisabled={!flowData.goal}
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
