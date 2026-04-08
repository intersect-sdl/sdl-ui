<script lang="ts">
  import "$lib/components.css";
  import type { ButtonProps, ButtonVariant, ButtonSize } from "./Button.types";
  import { twMerge } from "tailwind-merge";

  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    class: className = '',
    icon,
    children,
    text,
    ...props
  }: ButtonProps = $props();

  /**
   * CSS classes based on variant
   */
  const variantClasses = {
    primary: {
      base: "bg-primary text-primary-foreground",
      hover: "hover:bg-primary/90",
      focus: "focus:ring-4 focus:ring-ring/30",
      disabled: "dark:bg-primary dark:hover:bg-primary/90",
    },
    secondary: {
      base: "bg-secondary text-secondary-foreground border border-border",
      hover: "hover:bg-secondary/80",
      focus: "focus:ring-4 focus:ring-ring/20",
      disabled: "dark:bg-secondary dark:text-secondary-foreground dark:border-border",
    },
    tertiary: {
      base: "text-primary border border-primary bg-transparent",
      hover: "hover:text-primary-foreground hover:bg-primary",
      focus: "focus:ring-4 focus:ring-ring/30",
      disabled: "dark:border-primary dark:text-primary",
    },
    ghost: {
      base: "text-primary bg-transparent",
      hover: "hover:bg-primary/10",
      focus: "focus:ring-4 focus:ring-ring/20",
      disabled: "dark:text-primary",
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

<button {type} {disabled} class={classes} {...props}>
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
