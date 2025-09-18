<script lang="ts">
  import "$lib/components/components.css";
  import type { SpinnerProps, SpinnerSize, SpinnerColor } from "./Spinner.types";
  import { twMerge } from "tailwind-merge";

  const {
    size = 'md',
    color = 'primary',
    'aria-label': ariaLabel = 'Loading',
    class: className = ''
  } = $props<SpinnerProps>();

  /**
   * Base spinner styling classes
   */
  const baseClasses = 'animate-spin rounded-full border-2 border-solid border-current border-r-transparent';

  /**
   * Size-specific classes
   */
  const sizeClasses: Record<SpinnerSize, string> = {
    xs: 'w-3 h-3 border',
    sm: 'w-4 h-4 border',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-2',
    xl: 'w-12 h-12 border-4'
  };

  /**
   * Color-specific classes
   */
  const colorClasses: Record<SpinnerColor, string> = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
    gray: 'text-gray-600',
    white: 'text-white'
  };

  /**
   * Computed spinner classes
   */
  const spinnerClasses = $derived(
    twMerge(
      baseClasses,
      sizeClasses[size],
      colorClasses[color],
      className
    )
  );
</script>

<div
  class={spinnerClasses}
  role="status"
  aria-label={ariaLabel}
></div>
