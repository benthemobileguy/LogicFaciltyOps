/**
 * Theme System - The LOGIC Church Facility Operations App
 * Centralized design tokens for consistent UI across the application
 */

export { colors, type Colors } from './colors';
export { typography, type Typography } from './typography';
export { spacing, type Spacing } from './spacing';

// Complete theme object
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';

export const theme = {
  colors,
  typography,
  spacing,
} as const;

export type Theme = typeof theme;

// Default export
export default theme;
