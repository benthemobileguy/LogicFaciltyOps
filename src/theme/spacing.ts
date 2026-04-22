/**
 * Spacing System
 * Consistent spacing scale for margins, padding, and gaps
 */

export const spacing = {
  // Base spacing unit: 4px
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
  '6xl': 80,

  // Border Radius
  borderRadius: {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    full: 9999,
  },

  // Container Padding
  container: {
    padding: 16,
    paddingLarge: 24,
  },

  // Section Padding
  section: {
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
} as const;

export type Spacing = typeof spacing;
