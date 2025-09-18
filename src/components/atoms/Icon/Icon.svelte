<script lang="ts">
  import "$lib/components/components.css";
  import type { IconProps, IconSize, IconColor } from "./Icon.types";
  import { twMerge } from "tailwind-merge";
  
  // Import commonly used icons from flowbite-svelte-icons
  import {
    CheckOutline,
    CloseOutline,
    ExclamationCircleOutline,
    InfoCircleOutline,
    EyeOutline,
    EyeSlashOutline,
    UserOutline,
    EnvelopeOutline,
    LockOutline,
    SearchOutline,
    PlusOutline,
    MinusOutline,
    ChevronDownOutline,
    ChevronUpOutline,
    ChevronLeftOutline,
    ChevronRightOutline
  } from 'flowbite-svelte-icons';

  const {
    name,
    size = 'md',
    color = 'current',
    solid = false,
    'aria-label': ariaLabel = '',
    decorative = false,
    class: className = ''
  } = $props<IconProps>();

  /**
   * Size-specific classes
   */
  const sizeClasses: Record<IconSize, string> = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  /**
   * Color-specific classes
   */
  const colorClasses: Record<IconColor, string> = {
    current: 'text-current',
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
    gray: 'text-gray-600'
  };

  /**
   * Icon component mapping
   */
  const iconMap = {
    // Status icons
    'check': { solid: CheckOutline, outline: CheckOutline },
    'x-mark': { solid: CloseOutline, outline: CloseOutline },
    'exclamation-triangle': { solid: ExclamationCircleOutline, outline: ExclamationCircleOutline },
    'information-circle': { solid: InfoCircleOutline, outline: InfoCircleOutline },
    
    // UI icons
    'eye': { solid: EyeOutline, outline: EyeOutline },
    'eye-slash': { solid: EyeSlashOutline, outline: EyeSlashOutline },
    'user': { solid: UserOutline, outline: UserOutline },
    'envelope': { solid: EnvelopeOutline, outline: EnvelopeOutline },
    'lock-closed': { solid: LockOutline, outline: LockOutline },
    'magnifying-glass': { solid: SearchOutline, outline: SearchOutline },
    
    // Action icons
    'plus': { solid: PlusOutline, outline: PlusOutline },
    'minus': { solid: MinusOutline, outline: MinusOutline },
    
    // Navigation icons
    'chevron-down': { solid: ChevronDownOutline, outline: ChevronDownOutline },
    'chevron-up': { solid: ChevronUpOutline, outline: ChevronUpOutline },
    'chevron-left': { solid: ChevronLeftOutline, outline: ChevronLeftOutline },
    'chevron-right': { solid: ChevronRightOutline, outline: ChevronRightOutline }
  };

  /**
   * Computed icon classes
   */
  const iconClasses = $derived(
    twMerge(
      sizeClasses[size],
      colorClasses[color],
      className
    )
  );

  /**
   * Get the appropriate icon component
   */
  const IconComponent = $derived(() => {
    const iconConfig = iconMap[name as keyof typeof iconMap];
    if (!iconConfig) {
      console.warn(`Icon "${name}" not found in icon map`);
      return null;
    }
    return solid ? iconConfig.solid : iconConfig.outline;
  });

  /**
   * Accessibility attributes
   */
  const accessibilityProps = $derived(() => {
    if (decorative) {
      return { 'aria-hidden': 'true' };
    }
    return ariaLabel ? { 'aria-label': ariaLabel } : {};
  });
</script>

{#if IconComponent()}
  {@const Component = IconComponent()}
  <Component
    class={iconClasses}
    {...accessibilityProps}
  />
{:else}
  <div
    class={twMerge('inline-block bg-gray-300 rounded', iconClasses)}
    {...accessibilityProps}
    title={`Missing icon: ${name}`}
  ></div>
{/if}
