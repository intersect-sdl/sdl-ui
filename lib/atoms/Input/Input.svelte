<script lang="ts">
  import "$lib/components.css";
  import type { InputProps, InputVariant, InputSize } from "./Input.types";
  import { twMerge } from "tailwind-merge";

  let {
    variant = 'default',
    size = 'md',
    type = 'text',
    value = $bindable(''),
    placeholder = '',
    disabled = false,
    readonly = false,
    required = false,
    name = '',
    id = '',
    autocomplete = '',
    'aria-label': ariaLabel = '',
    'aria-describedby': ariaDescribedBy = '',
    class: className = '',
    error = '',
    helpText = '',
    oninput,
    onchange,
    onfocus,
    onblur
  }: InputProps = $props();

  /**
   * Base input styling classes
   */
  const baseClasses = 'block w-full border rounded-lg focus:ring-2 focus:outline-none transition-colors duration-200';

  /**
   * Size-specific classes
   */
  const sizeClasses: Record<InputSize, string> = {
    sm: 'px-2.5 py-1.5 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg'
  };

  /**
   * Variant-specific classes using shadcn CSS variables
   */
  const variantClasses: Record<InputVariant, string> = {
    default: 'border-input bg-background text-foreground focus:border-ring focus:ring-ring/20',
    error: 'border-destructive bg-background text-foreground focus:border-destructive focus:ring-destructive/20',
    success: 'border-green-500 bg-background text-foreground focus:border-green-500 focus:ring-green-500/20'
  };

  /**
   * Disabled state classes
   */
  const disabledClasses = 'opacity-50 cursor-not-allowed bg-muted';

  /**
   * Readonly state classes
   */
  const readonlyClasses = 'bg-muted cursor-default';

  /**
   * Computed input classes
   */
  const inputClasses = $derived(
    twMerge(
      baseClasses,
      sizeClasses[size],
      variantClasses[variant],
      disabled && disabledClasses,
      readonly && readonlyClasses,
      className
    )
  );

  /**
   * Generate unique ID if not provided
   */
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  const errorId = `${inputId}-error`;
  const helpId = `${inputId}-help`;
</script>

<div class="space-y-1">
  <input
    {type}
    bind:value
    class={inputClasses}
    {placeholder}
    {disabled}
    {readonly}
    {required}
    {name}
    id={inputId}
    {autocomplete}
    aria-label={ariaLabel}
    aria-describedby={twMerge(
      ariaDescribedBy,
      error ? errorId : '',
      helpText ? helpId : ''
    )}
    aria-invalid={variant === 'error'}
    {oninput}
    {onchange}
    {onfocus}
    {onblur}
  />

  {#if error}
    <p id={errorId} class="text-sm text-destructive" role="alert">
      {error}
    </p>
  {/if}

  {#if helpText && !error}
    <p id={helpId} class="text-sm text-muted-foreground">
      {helpText}
    </p>
  {/if}
</div>
