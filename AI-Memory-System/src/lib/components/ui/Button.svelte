<script lang="ts">
  import type { Component, Snippet } from 'svelte';

  // ---------------------------------------------------------------------------
  // Types
  // ---------------------------------------------------------------------------

  export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
  export type ButtonSize    = 'small' | 'medium' | 'large';

  interface Props {
    /** Visual style of the button. */
    variant?:      ButtonVariant;
    /** Size tier. Controls height, padding, gap, icon size, and radius. */
    size?:         ButtonSize;
    /** Native button type. */
    type?:         'button' | 'submit' | 'reset';
    /** Disables the button and applies the disabled visual state. */
    disabled?:     boolean;
    /**
     * Accessible label. Required when rendering an icon-only button
     * (no children are provided).
     */
    'aria-label'?: string;
    /** Lucide (or any Svelte) icon component rendered before the label. */
    leadingIcon?:  Component;
    /** Lucide (or any Svelte) icon component rendered after the label. */
    trailingIcon?: Component;
    /** Click handler. */
    onclick?:      (event: MouseEvent) => void;
    /** Button label content. Omit when using icon-only mode. */
    children?:     Snippet;
  }

  // ---------------------------------------------------------------------------
  // Props
  // ---------------------------------------------------------------------------

  let {
    variant  = 'primary',
    size     = 'medium',
    type     = 'button',
    disabled = false,
    'aria-label': ariaLabel,
    leadingIcon:  LeadingIcon,
    trailingIcon: TrailingIcon,
    onclick,
    children,
  }: Props = $props();

  // ---------------------------------------------------------------------------
  // Derived state
  // ---------------------------------------------------------------------------

  const ICON_SIZES: Record<ButtonSize, number> = {
    small:  16,
    medium: 20,
    large:  24,
  };

  const iconSize  = $derived(ICON_SIZES[size]);
  const isIconOnly = $derived(!children && (!!LeadingIcon || !!TrailingIcon));
</script>

<!-- =========================================================================
     Template
     ========================================================================= -->
<button
  {type}
  {disabled}
  aria-label={ariaLabel}
  {onclick}
  class="btn btn--{variant} btn--{size}"
  class:btn--icon-only={isIconOnly}
>
  {#if LeadingIcon}
    <LeadingIcon size={iconSize} aria-hidden="true" />
  {/if}

  {#if children}
    {@render children()}
  {/if}

  {#if TrailingIcon}
    <TrailingIcon size={iconSize} aria-hidden="true" />
  {/if}
</button>

<!-- =========================================================================
     Styles
     ========================================================================= -->
<style>
  /* ---- Base ---------------------------------------------------------------- */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    font-family: var(--font-family-base);

    /* Button typography token: 14px / SemiBold */
    font-size:      var(--typography-button-size);
    font-weight:    var(--typography-button-weight);
    line-height:    var(--typography-button-leading);
    letter-spacing: var(--typography-button-tracking);

    cursor:     pointer;
    user-select: none;
    white-space: nowrap;
    text-decoration: none;
    -webkit-font-smoothing: antialiased;

    transition:
      background-color 150ms ease,
      color            150ms ease,
      border-color     150ms ease;
  }

  .btn:focus-visible {
    outline:        2px solid var(--color-border-focus);
    outline-offset: 2px;
  }

  .btn:disabled {
    cursor: not-allowed;
  }

  /* ---- Sizes --------------------------------------------------------------- */

  /* Small: 32px height, 8/12 padding, 6px gap, radius 12px */
  .btn--small {
    height:        32px;
    padding:       8px 12px;
    gap:           6px;
    border-radius: var(--radius-md); /* 12px */
  }

  /* Medium: 40px height, 10/16 padding, 8px gap, radius 16px */
  .btn--medium {
    height:        40px;
    padding:       10px 16px;
    gap:           8px;
    border-radius: var(--radius-lg); /* 16px */
  }

  /* Large: 48px height, 12/20 padding, 10px gap, radius 20px, 16px SemiBold */
  .btn--large {
    height:        48px;
    padding:       12px 20px;
    gap:           10px;
    border-radius: var(--radius-xl);            /* 20px */
    font-size:     var(--typography-body-lg-size); /* 16px — semantic */
    font-weight:   var(--font-weight-semibold);    /* 600 — no 16px-SemiBold composite token */
  }

  /* Icon-only: square with no padding */
  .btn--icon-only.btn--small  { width: 32px; padding: 0; }
  .btn--icon-only.btn--medium { width: 40px; padding: 0; }
  .btn--icon-only.btn--large  { width: 48px; padding: 0; }

  /* ---- Primary ------------------------------------------------------------- */
  .btn--primary {
    background-color: var(--color-accent-default); /* Purple/500 */
    color:            var(--color-white);
    border-color:     transparent;
  }

  .btn--primary:hover:not(:disabled) {
    background-color: var(--color-accent-hover); /* Purple/600 */
  }

  .btn--primary:active:not(:disabled) {
    background-color: var(--color-accent-active); /* Purple/700 */
  }

  .btn--primary:disabled {
    background-color: var(--color-button-primary-disabled-bg);   /* Neutral/700 */
    color:            var(--color-button-primary-disabled-text); /* Neutral/400 */
  }

  /* ---- Secondary ----------------------------------------------------------- */
  .btn--secondary {
    background-color: var(--color-bg-surface);      /* Neutral/850 */
    color:            var(--color-text-primary);
    border-color:     var(--color-border-default);  /* Neutral/800 */
  }

  .btn--secondary:hover:not(:disabled) {
    background-color: var(--color-bg-elevated); /* Neutral/800 */
  }

  .btn--secondary:active:not(:disabled) {
    background-color: var(--color-bg-surface); /* Neutral/850 */
  }

  .btn--secondary:disabled {
    background-color: var(--color-bg-primary);  /* Neutral/900 */
    color:            var(--color-text-disabled); /* Neutral/600 */
    border-color:     var(--color-border-default);
  }

  /* ---- Ghost --------------------------------------------------------------- */
  .btn--ghost {
    background-color: transparent;
    color:            var(--color-text-secondary); /* Neutral/400 */
    border-color:     transparent;
  }

  .btn--ghost:hover:not(:disabled) {
    background-color: var(--color-bg-elevated); /* Neutral/800 */
    color:            var(--color-text-primary);
  }

  .btn--ghost:active:not(:disabled) {
    background-color: var(--color-bg-surface); /* Neutral/850 */
    color:            var(--color-text-primary);
  }

  .btn--ghost:disabled {
    background-color: transparent;
    color:            var(--color-text-disabled); /* Neutral/600 */
  }

  /* ---- Destructive --------------------------------------------------------- */
  .btn--destructive {
    background-color: var(--color-status-error); /* Red/500 — semantic */
    color:            var(--color-white);
    border-color:     transparent;
  }

  .btn--destructive:hover:not(:disabled) {
    background-color: var(--color-red-600); /* Red/600 — no semantic hover token */
  }

  .btn--destructive:active:not(:disabled) {
    background-color: var(--color-red-700); /* Red/700 — no semantic active token */
  }

  .btn--destructive:disabled {
    background-color: var(--color-bg-elevated); /* Neutral/800 */
    color:            var(--color-text-muted);  /* Neutral/500 */
  }
</style>
