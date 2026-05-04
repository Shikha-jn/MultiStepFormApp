import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ErrorBanner, ProgressBar, StepDots } from '../../components/ui';
import { COLORS } from '../../constants';
import { useFlowStore } from '../../store/flowStore';

import Step1Age from '../../components/steps/Step1Age';
import Step2Goal from '../../components/steps/Step2Goal';
import Step3Activity from '../../components/steps/Step3Activity';
import Step4Preferences from '../../components/steps/Step4Preferences';
import Step5Medical from '../../components/steps/Step5Medical';

export default function FlowStep() {
  const { step } = useLocalSearchParams<{ step: string }>();
  const stepNum = parseInt(step ?? '1', 10);

  const { totalSteps, showConditionalStep, error, clearError, loadProgress } = useFlowStore();
  const total = totalSteps();

  const handleNext = () => {
    if (stepNum >= total) {
      router.replace('/summary');
    } else {
      router.push(`/flow/${stepNum + 1}`);
    }
  };

  const handleBack = () => {
    if (stepNum <= 1) {
      router.back();
    } else {
      router.push(`/flow/${stepNum - 1}`);
    }
  };

  const renderStep = () => {
    switch (stepNum) {
      case 1:
        return <Step1Age onNext={handleNext} onBack={() => router.replace('/')} />;
      case 2:
        return <Step2Goal onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Step3Activity onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <Step4Preferences onNext={handleNext} onBack={handleBack} />;
      case 5:
        if (!showConditionalStep()) {
          // Should not reach here, but guard anyway
          router.replace('/summary');
          return null;
        }
        return <Step5Medical onNext={() => router.replace('/summary')} onBack={handleBack} />;
      default:
        router.replace('/');
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <ProgressBar current={stepNum} total={total} />
      <StepDots current={stepNum} total={total} />
      {error ? (
        <ErrorBanner
          message={error}
          onRetry={loadProgress}
          onDismiss={clearError}
        />
      ) : null}
      {renderStep()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: 48,
  },
});
