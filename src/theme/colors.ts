/**
 * The LOGIC Church Brand Colors
 * Based on thelogicchurch.org color scheme
 */

export const colors = {
  // Primary Brand Color
  primary: '#CE1F2F', // Red - Main CTAs, primary buttons, branding

  // Accent Colors
  success: '#10B981', // Green - Completed tasks, success states
  warning: '#F59E0B', // Amber/Gold - Pending tasks, warnings
  secondary: '#8B5CF6', // Purple - Coordinator features, secondary actions
  error: '#CE1F2F', // Red - Issues, alerts (same as primary for consistency)

  // Neutral Colors
  dark: '#1F2937', // Dark backgrounds, primary text
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  white: '#FFFFFF',
  black: '#000000',

  // Semantic Colors
  background: '#FFFFFF',
  surface: '#F9FAFB',
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    inverse: '#FFFFFF',
  },

  // Task Status Colors
  taskStatus: {
    completed: '#10B981', // Green
    pending: '#F59E0B', // Amber
    inProgress: '#8B5CF6', // Purple
    issue: '#CE1F2F', // Red
  },

  // Readiness Indicator Colors
  readiness: {
    red: '#CE1F2F', // < 50%
    yellow: '#F59E0B', // 50-89%
    green: '#10B981', // 90-100%
  },

  // Opacity Helpers
  opacity: (color: string, opacity: number) => {
    return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
  },
} as const;

export type Colors = typeof colors;
