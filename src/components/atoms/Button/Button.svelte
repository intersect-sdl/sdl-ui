<script lang="ts">
  import "$lib/components/components.css";
  import type { ButtonProps, ButtonVariant, ButtonSize } from "./Button.types";
  import { twMerge } from "tailwind-merge";
  import { createEventDispatcher } from "svelte";

  let {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    class: className = '',
    icon,
    children,
    text
  } = $props<ButtonProps>();

  /**
   * Event dispatcher for click events
   */
  const dispatch = createEventDispatcher<{
    click: MouseEvent;
  }>();

  /**
   * Handle click events
   */
  function handleClick(event: MouseEvent) {
    if (!disabled && !loading) {
      dispatch("click", event);
    }
  }

  /**
   * CSS classes based on variant
   */
  const variantClasses = {
    primary: {
      base: "bg-primary-600 text-white",
      hover: "hover:bg-blue-700",
      focus: "focus:ring-4 focus:ring-blue-300",
      disabled: "dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
    },
    secondary: {
      base: "bg-secondary-600 text-gray-900 border border-gray-300",
      hover: "hover:bg-gray-100",
      focus: "focus:ring-4 focus:ring-gray-200",
      disabled: "dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700",
    },
    tertiary: {
      base: "text-blue-700 border border-blue-700",
      hover: "hover:text-white hover:bg-blue-800",
      focus: "focus:ring-4 focus:ring-blue-300",
      disabled: "dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800",
    },
    ghost: {
      base: "text-blue-700",
      hover: "hover:text-blue-900",
      focus: "focus:ring-4 focus:ring-blue-300",
      disabled: "dark:text-blue-400 dark:hover:text-blue-300",
    },
  };

  /**
   * Computed classes for the button
   */
  const classes = $derived(
    twMerge(
      // Base styles
      "inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200",
      "focus:outline-none",

      // Variant styles
      variantClasses[variant].base,
      variantClasses[variant].hover,
      variantClasses[variant].focus,
      !disabled && variantClasses[variant].disabled,

      // Size styles
      size === "sm" && "px-3 py-2 text-xs",
      size === "md" && "px-5 py-2.5 text-sm",
      size === "lg" && "px-6 py-3 text-base",

      // State styles
      loading && "opacity-75 cursor-wait",
      disabled && "opacity-50 cursor-not-allowed",

      // Custom classes
      className
    )
  );

  /**
   * Loading spinner markup
   */
  const spinner = `
    <svg class="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
    </svg>
  `;
</script>

<button {type} {disabled} class={classes} onclick={handleClick}>
  {#if loading}
    {@html spinner}
  {/if}

  {#if icon && !loading}
    <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d={icon} />
    </svg>
  {/if}

  {#if children}
    {@render children?.()}
  {:else if text}
    {text}
  {/if}
</button>
