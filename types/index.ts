export type AgeRange = '13-17' | '18-24' | '25-34' | '35-44' | '45-54' | '55+';

export type Goal =
  | 'lose_weight'
  | 'build_muscle'
  | 'improve_endurance'
  | 'mental_wellness'
  | 'general_fitness';

export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';

export type DietPreference =
  | 'no_preference'
  | 'vegetarian'
  | 'vegan'
  | 'keto'
  | 'paleo'
  | 'gluten_free';

export type WorkoutTime = 'morning' | 'afternoon' | 'evening' | 'flexible';

export type MedicalCondition =
  | 'none'
  | 'heart_condition'
  | 'diabetes'
  | 'joint_problems'
  | 'hypertension'
  | 'other';

export interface FlowData {
  // Step 1 - Age
  ageRange: AgeRange | null;

  // Step 2 - Goal
  goal: Goal | null;

  // Step 3 - Activity level
  activityLevel: ActivityLevel | null;

  // Step 4 - Preferences
  dietPreference: DietPreference | null;
  workoutTime: WorkoutTime | null;

  // Step 5 (CONDITIONAL) - Medical (shown only if age >= 35 or goal = lose_weight)
  medicalConditions: MedicalCondition[];
  medicalNotes: string;
}

export interface ProgressRecord {
  currentStep: number;
  flowData: FlowData;
  completedAt?: string;
  updatedAt: string;
}
