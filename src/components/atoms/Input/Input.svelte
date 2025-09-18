<script lang="ts">
  import "$lib/components/components.css";
  import type { InputProps, InputVariant, InputSize } from "./Input.types";
  import { twMerge } from "tailwind-merge";
  import { createEventDispatcher } from "svelte";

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
    helpText = ''
  } = $props<InputProps>();

  /**
   * Event dispatcher for input events
   */
  const dispatch = createEventDispatcher<{
    input: Event;
    change: Event;
    focus: FocusEvent;
    blur: FocusEvent;
  }>();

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
   * Variant-specific classes
   */
  const variantClasses: Record<InputVariant, string> = {
    default: 'border-gray-300 focus:border-primary-500 focus:ring-primary-500/20 text-gray-900 bg-white',
    error: 'border-red-300 focus:border-red-500 focus:ring-red-500/20 text-gray-900 bg-white',
    success: 'border-green-300 focus:border-green-500 focus:ring-green-500/20 text-gray-900 bg-white'
  };

  /**
   * Disabled state classes
   */
  const disabledClasses = 'opacity-50 cursor-not-allowed bg-gray-50';

  /**
   * Readonly state classes
   */
  const readonlyClasses = 'bg-gray-50 cursor-default';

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
   * Handle input events
   */
  function handleInput(event: Event) {
    dispatch('input', event);
  }

  function handleChange(event: Event) {
    dispatch('change', event);
  }

  function handleFocus(event: FocusEvent) {
    dispatch('focus', event);
  }

  function handleBlur(event: FocusEvent) {
    dispatch('blur', event);
  }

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
    oninput={handleInput}
    onchange={handleChange}
    onfocus={handleFocus}
    onblur={handleBlur}
  />
  
  {#if error}
    <p id={errorId} class="text-sm text-red-600" role="alert">
      {error}
    </p>
  {/if}
  
  {#if helpText && !error}
    <p id={helpId} class="text-sm text-gray-500">
      {helpText}
    </p>
  {/if}
</div>
