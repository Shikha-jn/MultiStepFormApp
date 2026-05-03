import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useFlowStore } from '../../store/flowStore';
import { AgeRange } from '../../types';
import { COLORS } from '../../constants';
import { OptionCard, NavButtons, SectionTitle } from '../ui';

const AGE_OPTIONS: { value: AgeRange; label: string; emoji: string; sublabel: string }[] = [
  { value: '13-17', label: '13–17', emoji: '🌱', sublabel: 'Teen' },
  { value: '18-24', label: '18–24', emoji: '🚀', sublabel: 'Young adult' },
  { value: '25-34', label: '25–34', emoji: '💡', sublabel: 'Prime time' },
  { value: '35-44', label: '35–44', emoji: '🏔️', sublabel: 'Peak performance' },
  { value: '45-54', label: '45–54', emoji: '🌿', sublabel: 'Wisdom years' },
  { value: '55+', label: '55 & above', emoji: '⭐', sublabel: 'Golden era' },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step1Age({ onNext, onBack }: Props) {
  const { flowData, updateFlowData, isSaving } = useFlowStore();
  const [error, setError] = useState('');

  const handleSelect = (val: AgeRange) => {
    updateFlowData({ ageRange: val });
    setError('');
  };

  const handleNext = () => {
    if (!flowData.ageRange) {
      setError('Please select your age range to continue.');
      return;
    }
    onNext();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <SectionTitle
          badge="Step 1"
          title="How old are you?"
          subtitle="This helps us tailor recommendations to your life stage."
        />

        <View style={styles.options}>
          {AGE_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              sublabel={opt.sublabel}
              emoji={opt.emoji}
              selected={flowData.ageRange === opt.value}
              onPress={() => handleSelect(opt.value)}
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      <NavButtons
        onNext={handleNext}
        onBack={onBack}
        backLabel="Home"
        nextDisabled={!flowData.ageRange}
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
