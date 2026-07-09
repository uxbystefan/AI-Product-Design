/**
 * Color Design Tokens — AI Memory System
 *
 * TypeScript mirror of src/lib/styles/tokens/colors.css.
 * Use these constants when token values are needed in TS logic:
 *   - Canvas / WebGL rendering
 *   - Chart / data-vis libraries
 *   - Programmatic style generation
 *
 * In component CSS, always prefer: var(--color-*)
 */

// ---------------------------------------------------------------------------
// Primitive palette
// ---------------------------------------------------------------------------

export const colorPrimitive = {
  neutral: {
    50:  '#F8FAFC',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#283548',
    800: '#1F2A3A',
    850: '#141D2D',
    900: '#0F1623',
    950: '#070B12',
  },
  purple: {
    500: '#7C3AED',
    600: '#6D28D9',
    700: '#5B21B6',
  },
  blue: {
    400: '#38BDF8',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
  },
  teal: {
    500: '#14B8A6',
  },
  green: {
    500: '#10B981',
  },
  yellow: {
    400: '#FACC15',
  },
  orange: {
    500: '#F97316',
  },
  red: {
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
  },
  white: '#FFFFFF',
  black: '#000000',
} as const;

export type ColorPrimitive = typeof colorPrimitive;

// ---------------------------------------------------------------------------
// Semantic tokens
// ---------------------------------------------------------------------------

export const colorSemantic = {
  border: {
    default: colorPrimitive.neutral[800],  // Neutral/800
    subtle:  colorPrimitive.neutral[700],  // Neutral/700
  },
  button: {
    primaryDisabledBg:   colorPrimitive.neutral[700],  // Neutral/700
    primaryDisabledText: colorPrimitive.neutral[400],  // Neutral/400
  },
} as const;

export type ColorSemantic = typeof colorSemantic;
