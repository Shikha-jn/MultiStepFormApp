export const COLORS = {
  bg: '#0A0A0F',
  bgCard: '#13131A',
  bgElevated: '#1C1C27',
  accent: '#7C3AED',
  accentLight: '#A78BFA',
  accentGlow: '#7C3AED33',
  teal: '#14B8A6',
  tealLight: '#5EEAD4',
  gold: '#F59E0B',
  goldLight: '#FCD34D',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  textDim: '#475569',
  border: '#1E293B',
  borderLight: '#334155',
  error: '#EF4444',
  success: '#10B981',
  white: '#FFFFFF',
} as const;

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
} as const;

export const STEP_LABELS = [
  'Age Range',
  'Your Goal',
  'Activity Level',
  'Preferences',
  'Health Info',
];

// Step 5 is conditional - shown if age >= 35 OR goal = lose_weight
export const TOTAL_BASE_STEPS = 4;
export const TOTAL_STEPS_WITH_CONDITIONAL = 5;

export const BACKEND_URL = 'https://healthflow-backend.onrender.com'; // mock — explained in README
// We use a local Express mock or async-storage fallback
