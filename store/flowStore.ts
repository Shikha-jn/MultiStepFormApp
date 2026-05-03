import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { apiGetProgress, apiSaveProgress } from "../backend/api";
import { FlowData, ProgressRecord } from "../types";

const STORAGE_KEY = "@healthflow_progress";

const DEFAULT_FLOW_DATA: FlowData = {
  ageRange: null,
  goal: null,
  activityLevel: null,
  dietPreference: null,
  workoutTime: null,
  medicalConditions: [],
  medicalNotes: "",
};

interface FlowStore {
  currentStep: number;
  flowData: FlowData;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  isCompleted: boolean;
  hasRestoredProgress: boolean;

  // Computed
  showConditionalStep: () => boolean;
  totalSteps: () => number;

  // Actions
  setStep: (step: number) => void;
  updateFlowData: (data: Partial<FlowData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  saveProgress: () => Promise<void>;
  loadProgress: () => Promise<void>;
  resetFlow: () => Promise<void>;
  completeFlow: () => Promise<void>;
  clearError: () => void;
}

export const useFlowStore = create<FlowStore>((set, get) => ({
  currentStep: 1,
  flowData: DEFAULT_FLOW_DATA,
  isLoading: false,
  isSaving: false,
  error: null,
  isCompleted: false,
  hasRestoredProgress: false,

  showConditionalStep: () => {
    const { flowData } = get();
    const olderAge =
      flowData.ageRange === "35-44" ||
      flowData.ageRange === "45-54" ||
      flowData.ageRange === "55+";
    const weightGoal = flowData.goal === "lose_weight";
    return olderAge || weightGoal;
  },

  totalSteps: () => {
    return get().showConditionalStep() ? 5 : 4;
  },

  setStep: (step) => set({ currentStep: step }),

  updateFlowData: (data) => {
    set((state) => ({
      flowData: { ...state.flowData, ...data },
      error: null,
    }));
  },

  nextStep: () => {
    const { currentStep, totalSteps, saveProgress } = get();
    const next = currentStep + 1;
    if (next <= totalSteps()) {
      set({ currentStep: next });
      saveProgress();
    }
  },

  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 1) {
      set({ currentStep: currentStep - 1 });
    }
  },

  saveProgress: async () => {
    const { currentStep, flowData, isCompleted } = get();
    set({ isSaving: true });

    const record: ProgressRecord = {
      currentStep,
      flowData,
      updatedAt: new Date().toISOString(),
      ...(isCompleted ? { completedAt: new Date().toISOString() } : {}),
    };

    try {
      debugger;
      // Local persistence (always)
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(record));

      // Remote sync (best-effort)
      await apiSaveProgress(record);
    } catch (err) {
      // Remote failed but local is saved — non-blocking
      console.warn("Remote save failed, local saved:", err);
    } finally {
      set({ isSaving: false });
    }
  },

  loadProgress: async () => {
    set({ isLoading: true });
    try {
      // Try remote first
      let record: ProgressRecord | null = null;

      try {
        record = await apiGetProgress();
      } catch {
        // Fall back to local
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) record = JSON.parse(raw);
      }

      if (record) {
        set({
          currentStep: record.currentStep,
          flowData: record.flowData,
          isCompleted: !!record.completedAt,
          hasRestoredProgress: true,
        });
      }
    } catch (err) {
      set({ error: "Failed to load saved progress." });
    } finally {
      set({ isLoading: false });
    }
  },

  resetFlow: async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    set({
      currentStep: 1,
      flowData: DEFAULT_FLOW_DATA,
      isCompleted: false,
      error: null,
      hasRestoredProgress: false,
    });
  },

  completeFlow: async () => {
    set({ isCompleted: true });
    const { saveProgress } = get();
    await saveProgress();
  },

  clearError: () => set({ error: null }),
}));
