/**
 * Icon Design Tokens — AI Memory System
 *
 * TypeScript mirror of src/lib/styles/tokens/icons.css.
 * Uses Lucide as the icon library (@lucide/svelte).
 */

// ---------------------------------------------------------------------------
// Primitive scale  (name → rem value)
// ---------------------------------------------------------------------------

export const iconSize = {
  16: '1rem',     /* 16px */
  20: '1.25rem',  /* 20px */
  24: '1.5rem',   /* 24px */
} as const;

// ---------------------------------------------------------------------------
// Semantic aliases
// ---------------------------------------------------------------------------

export const iconSizes = {
  sm: iconSize[16],   /* 16px — small  */
  md: iconSize[20],   /* 20px — medium (default) */
  lg: iconSize[24],   /* 24px — large  */
} as const;

// ---------------------------------------------------------------------------
// Stroke
// ---------------------------------------------------------------------------

export const iconStroke = {
  default: 2,
} as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type IconSizeStep   = keyof typeof iconSize;
export type IconSizeAlias  = keyof typeof iconSizes;
export type IconStrokeStep = keyof typeof iconStroke;
