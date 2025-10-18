export const colors = {
  primary: '#0808C1',
  secondary: '#11BFE2',
  accent: '#FC3903',
  background: '#FFFFFF',
  backgroundLight: '#F8FAFC',
  surface: '#FFFFFF',
  text: {
    primary: '#0808C1',
    secondary: '#666666',
    light: '#CCCCCC',
    white: '#FFFFFF',
  },
  status: {
    success: '#28A745',
    warning: '#FFC107',
    error: '#FC3903',
    info: '#11BFE2',
  },
  border: '#E0E0E0',
  divider: '#F0F0F0',
  disabled: '#CCCCCC',
  shadow: 'rgba(8, 8, 193, 0.15)',
};

export const fonts = {
  family: {
    primary: 'LebronSlab',
    secondary: 'CaviarDreams',
  },
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
  },
  weights: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 6,
  },
};