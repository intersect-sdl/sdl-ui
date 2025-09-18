<script lang="ts">
  import "$lib/components/components.css";
  import type { LabelProps, LabelSize } from "./Label.types";
  import { twMerge } from "tailwind-merge";

  const {
    size = 'md',
    required = false,
    for: forAttribute = '',
    class: className = '',
    children
  } = $props<LabelProps>();

  /**
   * Base label styling classes
   */
  const baseClasses = 'block font-medium text-gray-700';

  /**
   * Size-specific classes
   */
  const sizeClasses: Record<LabelSize, string> = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  /**
   * Computed label classes
   */
  const labelClasses = $derived(
    twMerge(
      baseClasses,
      sizeClasses[size],
      className
    )
  );
</script>

<label for={forAttribute} class={labelClasses}>
  {@render children?.()}
  {#if required}
    <span class="text-red-500 ml-1" aria-label="required">*</span>
  {/if}
</label>
