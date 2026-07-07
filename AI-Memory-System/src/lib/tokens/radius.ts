/**
 * Border Radius Design Tokens — AI Memory System
 *
 * TypeScript mirror of src/lib/styles/tokens/radius.css.
 */

// ---------------------------------------------------------------------------
// Primitive scale
// ---------------------------------------------------------------------------

export const radius = {
  8:    '0.5rem',
  12:   '0.75rem',
  16:   '1rem',
  20:   '1.25rem',
  24:   '1.5rem',
  pill: '9999px',
} as const;

// ---------------------------------------------------------------------------
// Semantic aliases
// ---------------------------------------------------------------------------

export const radiusSemantic = {
  sm:   radius[8],
  md:   radius[12],
  lg:   radius[16],
  xl:   radius[20],
  '2xl': radius[24],
  full: radius.pill,
} as const;

export type RadiusStep    = keyof typeof radius;
export type RadiusSemantic = keyof typeof radiusSemantic;
