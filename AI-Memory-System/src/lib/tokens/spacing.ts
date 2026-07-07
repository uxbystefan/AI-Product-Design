/**
 * Spacing Design Tokens — AI Memory System
 *
 * TypeScript mirror of src/lib/styles/tokens/spacing.css.
 */

// ---------------------------------------------------------------------------
// Primitive scale  (step → rem value)
// ---------------------------------------------------------------------------

export const space = {
  1:  '0.25rem',  /*  4px */
  2:  '0.5rem',   /*  8px */
  3:  '0.75rem',  /* 12px */
  4:  '1rem',     /* 16px */
  5:  '1.25rem',  /* 20px */
  6:  '1.5rem',   /* 24px */
  8:  '2rem',     /* 32px */
  10: '2.5rem',   /* 40px */
  12: '3rem',     /* 48px */
  16: '4rem',     /* 64px */
  20: '5rem',     /* 80px */
  24: '6rem',     /* 96px */
} as const;

// ---------------------------------------------------------------------------
// Semantic aliases
// ---------------------------------------------------------------------------

export const spacing = {
  xs:   space[1],   /*  4px */
  sm:   space[2],   /*  8px */
  md:   space[4],   /* 16px */
  lg:   space[6],   /* 24px */
  xl:   space[8],   /* 32px */
  '2xl': space[10], /* 40px */
  '3xl': space[12], /* 48px */
  '4xl': space[16], /* 64px */
  '5xl': space[20], /* 80px */
  '6xl': space[24], /* 96px */
} as const;

export type SpaceStep   = keyof typeof space;
export type SpacingSize = keyof typeof spacing;
