

export const colors = {
  primary: '#FFCC00',
  primaryDark: '#E6B800',
  primaryLight: '#FFE066',
  secondary: '#000000',
  muted: '#DEDEDE',
  mutedDark: '#B0B0B0',
  background: '#F8F8F8',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',
  textInverse: '#FFFFFF',
  border: '#E8E8E8',
  borderLight: '#F0F0F0',
  error: '#E53E3E',
  errorLight: '#FED7D7',
  success: '#38A169',
  successLight: '#C6F6D5',
  warning: '#DD6B20',
  skeleton: '#E2E8F0',
  skeletonHighlight: '#EDF2F7',
  overlay: 'rgba(0,0,0,0.5)',
  shadow: 'rgba(0,0,0,0.08)',
  heart: '#E53E3E',
  star: '#FFB800',
  veg: '#38A169',
  nonVeg: '#E53E3E',
} as const;

export const fonts = {
  primary: {
    regular: 'FiraSans-Regular',
    medium: 'FiraSans-Medium',
    semiBold: 'FiraSans-SemiBold',
    bold: 'FiraSans-Bold',
  },
  secondary: {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semiBold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
  },
} as const;

export const fontSizes = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  h3: 22,
  h2: 24,
  h1: 28,
  hero: 32,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 999,
} as const;

export const shadows = {
  sm: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;
