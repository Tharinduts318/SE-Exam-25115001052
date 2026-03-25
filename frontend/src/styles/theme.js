// Color Palette
export const colors = {
  // Backgrounds
  bg: '#f5f7fb',
  surface: '#ffffff',

  // Primary
  primary: '#635bff',
  primaryDark: '#4b43dc',

  // Auth theme
  authBgGradient: 'linear-gradient(135deg, #001a4d 0%, #003d99 100%)',
  authBrandDark: '#001a4d',
  authBrandLight: '#003d99',

  // Text
  text: '#1e2432',
  textSecondary: '#667085',
  textMuted: '#999',

  // Borders
  border: '#e4e7ec',
  borderLight: '#f5f6f8',

  // Status
  success: '#12b76a',
  warning: '#f79009',
  danger: '#f04438',
  info: '#2563eb',

  // Semantic
  error: '#f04438',
  errorBg: '#fee',
  errorText: '#c33',
};

// Typography
export const typography = {
  fontFamily: "'Inter', Arial, sans-serif",
  sizes: {
    xs: '12px',
    sm: '13px',
    base: '14px',
    lg: '16px',
    xl: '18px',
    '2xl': '20px',
    '3xl': '24px',
    '4xl': '28px',
    '5xl': '32px',
    '6xl': '40px',
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

// Spacing
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
};

// Shadows
export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px rgba(0, 0, 0, 0.1)',
  lg: '0 8px 16px rgba(0, 0, 0, 0.1)',
  xl: '0 14px 32px rgba(15, 23, 42, 0.08)',
};

// Transitions
export const transitions = {
  fast: '150ms ease-out',
  base: '200ms ease-out',
  slow: '300ms ease-out',
};

// Border Radius
export const borderRadius = {
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  full: '9999px',
};

// Breakpoints
export const breakpoints = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
};

// Legacy theme export for backward compatibility
export const theme = {
  colors: {
    background: colors.bg,
    surface: colors.surface,
    primary: colors.primary,
    primaryDark: colors.primaryDark,
    text: colors.text,
    muted: colors.textSecondary,
    border: colors.border,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger,
  },
  font: {
    family: typography.fontFamily,
    headingWeight: typography.weights.bold,
    bodyWeight: typography.weights.normal,
  },
};
