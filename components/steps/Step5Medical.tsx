import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { COLORS } from '../../constants';
import { useFlowStore } from '../../store/flowStore';
import { MedicalCondition } from '../../types';
import { MultiSelectCard, NavButtons, SectionTitle } from '../ui';

const CONDITION_OPTIONS: { value: MedicalCondition; label: string; emoji: string }[] = [
  { value: 'none', label: 'None', emoji: '✅' },
  { value: 'heart_condition', label: 'Heart Condition', emoji: '❤️' },
  { value: 'diabetes', label: 'Diabetes', emoji: '🩸' },
  { value: 'joint_problems', label: 'Joint Problems', emoji: '🦴' },
  { value: 'hypertension', label: 'Hypertension', emoji: '💊' },
  { value: 'other', label: 'Other', emoji: '📋' },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step5Medical({ onNext, onBack }: Props) {
  const { flowData, updateFlowData, isSaving, completeFlow} = useFlowStore();
  const [error, setError] = useState('');

  const toggleCondition = (val: MedicalCondition) => {
    let current = [...flowData.medicalConditions];

    if (val === 'none') {
      // selecting "none" clears all others
      updateFlowData({ medicalConditions: ['none'] });
      return;
    }

    // If selecting something else, remove "none"
    current = current.filter((c) => c !== 'none');

    if (current.includes(val)) {
      current = current.filter((c) => c !== val);
    } else {
      current.push(val);
    }

    updateFlowData({ medicalConditions: current });
    setError('');
  };

  const handleFinish = async () => {
    if (flowData.medicalConditions.length === 0) {
      setError('Please select at least one option (or "None").');
      return;
    }
    // await completeFlow();
    router.replace('/summary');
    // onNext();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <SectionTitle
          badge="Step 5 · Conditional"
          title="Any health conditions?"
          subtitle="This step appeared based on your age or goal. It helps us keep your plan safe and effective."
        />

        <View style={styles.grid}>
          {CONDITION_OPTIONS.map((opt) => (
            <MultiSelectCard
              key={opt.value}
              label={opt.label}
              emoji={opt.emoji}
              selected={flowData.medicalConditions.includes(opt.value)}
              onPress={() => toggleCondition(opt.value)}
            />
          ))}
        </View>

        <Text style={styles.notesLabel}>Additional notes (optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Describe any specific concerns…"
          placeholderTextColor={COLORS.textDim}
          value={flowData.medicalNotes}
          onChangeText={(t) => updateFlowData({ medicalNotes: t })}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      <NavButtons
        onNext={handleFinish}
        onBack={onBack}
        nextLabel="Continue"
        nextDisabled={flowData.medicalConditions.length === 0}
        isSaving={isSaving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 24 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
    gap: 0,
  },
  notesLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDim,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginTop: 20,
    marginBottom: 10,
  },
  notesInput: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: 14,
    color: COLORS.text,
    fontSize: 15,
    minHeight: 100,
  },
  errorText: { color: COLORS.error, fontSize: 13, marginTop: 10, textAlign: 'center' },
});
