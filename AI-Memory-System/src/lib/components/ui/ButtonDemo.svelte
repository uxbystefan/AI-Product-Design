<script lang="ts">
  import { Plus, ArrowRight, Search, Trash2, Download } from '@lucide/svelte';
  import Button from './Button.svelte';
</script>

<div class="demo">

  <h1 class="demo__title">Button</h1>
  <p class="demo__subtitle">All variants, sizes, icon configurations, and disabled states.</p>

  <!-- =========================================================================
       Variants
       ========================================================================= -->
  <section class="demo__section">
    <h2 class="demo__section-title">Variants</h2>
    <div class="demo__row">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  </section>

  <!-- =========================================================================
       Sizes
       ========================================================================= -->
  <section class="demo__section">
    <h2 class="demo__section-title">Sizes</h2>

    <p class="demo__label">Primary</p>
    <div class="demo__row demo__row--center">
      <Button variant="primary" size="small">Small</Button>
      <Button variant="primary" size="medium">Medium</Button>
      <Button variant="primary" size="large">Large</Button>
    </div>

    <p class="demo__label">Secondary</p>
    <div class="demo__row demo__row--center">
      <Button variant="secondary" size="small">Small</Button>
      <Button variant="secondary" size="medium">Medium</Button>
      <Button variant="secondary" size="large">Large</Button>
    </div>

    <p class="demo__label">Ghost</p>
    <div class="demo__row demo__row--center">
      <Button variant="ghost" size="small">Small</Button>
      <Button variant="ghost" size="medium">Medium</Button>
      <Button variant="ghost" size="large">Large</Button>
    </div>
  </section>

  <!-- =========================================================================
       Icons
       ========================================================================= -->
  <section class="demo__section">
    <h2 class="demo__section-title">With Icons</h2>

    <p class="demo__label">Leading icon</p>
    <div class="demo__row">
      <Button variant="primary"     leadingIcon={Plus}>Add Item</Button>
      <Button variant="secondary"   leadingIcon={Download}>Export</Button>
      <Button variant="ghost"       leadingIcon={Search}>Search</Button>
      <Button variant="destructive" leadingIcon={Trash2}>Delete</Button>
    </div>

    <p class="demo__label">Trailing icon</p>
    <div class="demo__row">
      <Button variant="primary"   trailingIcon={ArrowRight}>Continue</Button>
      <Button variant="secondary" trailingIcon={ArrowRight}>Learn more</Button>
      <Button variant="ghost"     trailingIcon={ArrowRight}>View all</Button>
    </div>

    <p class="demo__label">Icon only — sizes</p>
    <div class="demo__row demo__row--center">
      <Button variant="primary" leadingIcon={Plus} size="small"  aria-label="Add" />
      <Button variant="primary" leadingIcon={Plus} size="medium" aria-label="Add" />
      <Button variant="primary" leadingIcon={Plus} size="large"  aria-label="Add" />
    </div>

    <p class="demo__label">Icon only — variants</p>
    <div class="demo__row demo__row--center">
      <Button variant="primary"     leadingIcon={Plus}   aria-label="Add" />
      <Button variant="secondary"   leadingIcon={Search} aria-label="Search" />
      <Button variant="ghost"       leadingIcon={Search} aria-label="Search" />
      <Button variant="destructive" leadingIcon={Trash2} aria-label="Delete" />
    </div>
  </section>

  <!-- =========================================================================
       Disabled states
       ========================================================================= -->
  <section class="demo__section">
    <h2 class="demo__section-title">Disabled States</h2>

    <p class="demo__label">Text only</p>
    <div class="demo__row">
      <Button variant="primary"     disabled>Primary</Button>
      <Button variant="secondary"   disabled>Secondary</Button>
      <Button variant="ghost"       disabled>Ghost</Button>
      <Button variant="destructive" disabled>Destructive</Button>
    </div>

    <p class="demo__label">With icons</p>
    <div class="demo__row">
      <Button variant="primary"     leadingIcon={Plus}     disabled>Add Item</Button>
      <Button variant="secondary"   leadingIcon={Download} disabled>Export</Button>
      <Button variant="ghost"       leadingIcon={Search}   disabled>Search</Button>
      <Button variant="destructive" leadingIcon={Trash2}   disabled>Delete</Button>
    </div>

    <p class="demo__label">Icon only</p>
    <div class="demo__row demo__row--center">
      <Button variant="primary"     leadingIcon={Plus}   disabled aria-label="Add" />
      <Button variant="secondary"   leadingIcon={Search} disabled aria-label="Search" />
      <Button variant="ghost"       leadingIcon={Search} disabled aria-label="Search" />
      <Button variant="destructive" leadingIcon={Trash2} disabled aria-label="Delete" />
    </div>
  </section>

</div>

<style>
  .demo {
    background-color: var(--color-bg-primary);
    padding:          var(--spacing-3xl);
    min-height:       100vh;
    font-family:      var(--font-family-base);
  }

  .demo__title {
    font-size:      var(--typography-h1-size);
    font-weight:    var(--typography-h1-weight);
    line-height:    var(--typography-h1-leading);
    letter-spacing: var(--typography-h1-tracking);
    color:          var(--color-text-primary);
    margin:         0 0 var(--spacing-sm);
  }

  .demo__subtitle {
    font-size:   var(--typography-body-md-size);
    font-weight: var(--typography-body-md-weight);
    color:       var(--color-text-secondary);
    margin:      0 0 var(--spacing-xl);
  }

  /* Section ------------------------------------------------------------------ */
  .demo__section {
    margin-bottom: var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
    border-bottom: 1px solid var(--color-border-default);
  }

  .demo__section:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }

  .demo__section-title {
    font-size:      var(--typography-h3-size);
    font-weight:    var(--typography-h3-weight);
    line-height:    var(--typography-h3-leading);
    letter-spacing: var(--typography-h3-tracking);
    color:          var(--color-text-primary);
    margin:         0 0 var(--spacing-md);
  }

  /* Rows --------------------------------------------------------------------- */
  .demo__row {
    display:     flex;
    flex-wrap:   wrap;
    align-items: flex-start;
    gap:         var(--spacing-md);
    padding:     var(--spacing-sm) 0;
  }

  .demo__row--center {
    align-items: center;
  }

  /* Labels ------------------------------------------------------------------- */
  .demo__label {
    display:        block;
    font-size:      var(--typography-label-size);
    font-weight:    var(--typography-label-weight);
    letter-spacing: var(--typography-label-tracking);
    color:          var(--color-text-muted);
    margin:         var(--spacing-md) 0 0;
  }

  .demo__label:first-of-type {
    margin-top: 0;
  }
</style>
