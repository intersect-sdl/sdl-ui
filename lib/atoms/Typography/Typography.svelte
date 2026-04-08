<script lang="ts">
  import "$lib/components.css";
  import type { TypographyProps, TypographyVariant, TypographyWeight, TypographyColor, TypographyAlign } from "./Typography.types";
  import { twMerge } from "tailwind-merge";

  const {
    variant = 'body1',
    element = undefined,
    weight = 'normal',
    color = 'inherit',
    align = 'left',
    truncate = false,
    class: className = '',
    children
  } = $props<TypographyProps>();

  /**
   * Variant-specific classes and default elements
   */
  const variantConfig: Record<TypographyVariant, { classes: string; defaultElement: keyof HTMLElementTagNameMap }> = {
    h1: { classes: 'text-4xl font-bold', defaultElement: 'h1' },
    h2: { classes: 'text-3xl font-bold', defaultElement: 'h2' },
    h3: { classes: 'text-2xl font-bold', defaultElement: 'h3' },
    h4: { classes: 'text-xl font-bold', defaultElement: 'h4' },
    h5: { classes: 'text-lg font-bold', defaultElement: 'h5' },
    h6: { classes: 'text-base font-bold', defaultElement: 'h6' },
    subtitle1: { classes: 'text-lg font-medium', defaultElement: 'p' },
    subtitle2: { classes: 'text-base font-medium', defaultElement: 'p' },
    body1: { classes: 'text-base', defaultElement: 'p' },
    body2: { classes: 'text-sm', defaultElement: 'p' },
    caption: { classes: 'text-xs', defaultElement: 'span' },
    overline: { classes: 'text-xs uppercase tracking-wider', defaultElement: 'span' }
  };

  /**
   * Weight-specific classes
   */
  const weightClasses: Record<TypographyWeight, string> = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  };

  /**
   * Color-specific classes
   */
  const colorClasses: Record<TypographyColor, string> = {
    primary: 'text-primary-foreground',
    secondary: 'text-secondary-foreground',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-destructive',
    gray: 'text-muted-foreground',
    inherit: 'text-inherit'
  };

  /**
   * Alignment-specific classes
   */
  const alignClasses: Record<TypographyAlign, string> = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify'
  };

  /**
   * Computed element to render
   */
  const elementToRender = $derived(element || variantConfig[variant].defaultElement);

  /**
   * Computed typography classes
   */
  const typographyClasses = $derived(
    twMerge(
      variantConfig[variant].classes,
      weightClasses[weight],
      colorClasses[color],
      alignClasses[align],
      truncate && 'truncate',
      className
    )
  );
</script>

<svelte:element this={elementToRender} class={typographyClasses}>
  {@render children?.()}
</svelte:element>
