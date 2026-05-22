
export const Colors = {

  primary: '#F97316',
  primaryDark: '#EA580C',
  primaryLight: '#FED7AA',
  primarySurface: '#FFF7ED',

  secondary: '#4D7C57',
  secondaryLight: '#BBF7D0',
  secondaryDark: '#166534',

  background: '#FFF8F1',
  surface: '#FFFFFF',
  surfaceAlt: '#F9FAFB',

  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textInverse: '#FFFFFF',

  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  borderDark: '#D1D5DB',

  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  warning: '#FBBF24',
  warningLight: '#FEF3C7',
  success: '#16A34A',
  successLight: '#DCFCE7',
  info: '#2563EB',
  infoLight: '#DBEAFE',

  dark: {
    background: '#111827',
    surface: '#1F2937',
    card: '#273244',
    border: '#374151',
    textPrimary: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textTertiary: '#9CA3AF',
  },

  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.2)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',

  gradientPrimary: ['#F97316', '#EA580C'] as [string, string],
  gradientWarm: ['#FFF8F1', '#FED7AA'] as [string, string],
  gradientCard: ['#FFFFFF', '#FFF8F1'] as [string, string],

  tabActive: '#F97316',
  tabInactive: '#9CA3AF',
  tabBackground: '#FFFFFF',

  star: '#FBBF24',

  skeleton: '#E5E7EB',
  skeletonHighlight: '#F3F4F6',
} as const;

export type ColorKey = keyof typeof Colors;