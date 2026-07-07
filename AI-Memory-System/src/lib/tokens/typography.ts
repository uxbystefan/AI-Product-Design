/**
 * Typography Design Tokens — AI Memory System
 *
 * TypeScript mirror of src/lib/styles/tokens/typography.css.
 */

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

export const fontFamily = {
  base: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
} as const;

export const fontSize = {
  12: '0.75rem',
  13: '0.8125rem',
  14: '0.875rem',
  16: '1rem',
  18: '1.125rem',
  20: '1.25rem',
  24: '1.5rem',
  32: '2rem',
  40: '2.5rem',
} as const;

export const fontWeight = {
  regular:  400,
  medium:   500,
  semibold: 600,
  bold:     700,
} as const;

export const lineHeight = {
  none:    1,
  tight:   1.15,
  snug:    1.25,
  normal:  1.4,
  relaxed: 1.5,
  loose:   1.625,
} as const;

export const letterSpacing = {
  tighter: '-0.03em',
  tight:   '-0.01em',
  normal:   '0em',
  wide:     '0.02em',
  wider:    '0.05em',
  widest:   '0.1em',
} as const;

// ---------------------------------------------------------------------------
// Composite typography styles
// ---------------------------------------------------------------------------

export interface TypographyStyle {
  fontSize:      string;
  fontWeight:    number;
  lineHeight:    number;
  letterSpacing: string;
}

export const typographyStyles = {
  display: {
    fontSize:      fontSize[40],
    fontWeight:    fontWeight.bold,
    lineHeight:    lineHeight.tight,
    letterSpacing: letterSpacing.tighter,
  },
  h1: {
    fontSize:      fontSize[32],
    fontWeight:    fontWeight.bold,
    lineHeight:    lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h2: {
    fontSize:      fontSize[24],
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.snug,
    letterSpacing: letterSpacing.tight,
  },
  h3: {
    fontSize:      fontSize[20],
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  h4: {
    fontSize:      fontSize[18],
    fontWeight:    fontWeight.medium,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  bodyLg: {
    fontSize:      fontSize[16],
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.relaxed,
    letterSpacing: letterSpacing.normal,
  },
  bodyMd: {
    fontSize:      fontSize[14],
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.relaxed,
    letterSpacing: letterSpacing.normal,
  },
  label: {
    fontSize:      fontSize[13],
    fontWeight:    fontWeight.medium,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  caption: {
    fontSize:      fontSize[12],
    fontWeight:    fontWeight.medium,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  button: {
    fontSize:      fontSize[14],
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.none,
    letterSpacing: letterSpacing.wide,
  },
  numberXl: {
    fontSize:      fontSize[32],
    fontWeight:    fontWeight.bold,
    lineHeight:    lineHeight.none,
    letterSpacing: letterSpacing.tighter,
  },
  numberMd: {
    fontSize:      fontSize[24],
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.none,
    letterSpacing: letterSpacing.tight,
  },
} as const satisfies Record<string, TypographyStyle>;

export type TypographyStyleKey = keyof typeof typographyStyles;
