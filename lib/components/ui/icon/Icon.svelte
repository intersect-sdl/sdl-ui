<script lang="ts">
  import "$lib/components.css";
  import type { IconProps, IconSize, IconColor } from "./Icon.types";
  import { twMerge } from "tailwind-merge";

  // Import icons from lucide-svelte
  import {
    Check,
    X,
    AlertCircle,
    Info,
    Eye,
    EyeOff,
    User,
    Mail,
    Lock,
    Search,
    Plus,
    Minus,
    ChevronDown,
    ChevronUp,
    ChevronLeft,
    ChevronRight,
    BarChart,
    LayoutGrid,
    Mailbox,
    UserRound,
    CirclePlus,
    Image,
    type Icon as LucideIcon
  } from 'lucide-svelte';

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
    primary: 'text-primary',
    secondary: 'text-secondary',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-destructive',
    gray: 'text-muted-foreground'
  };

  /**
   * Icon component mapping — lucide-svelte icons keyed by semantic name.
   * Both `solid` and `outline` resolve to the same lucide icon (lucide uses
   * stroke weight instead of filled/outlined variants).
   */
  const iconMap: Record<string, { solid: typeof LucideIcon; outline: typeof LucideIcon }> = {
    // Status icons
    'check': { solid: Check, outline: Check },
    'x-mark': { solid: X, outline: X },
    'exclamation-triangle': { solid: AlertCircle, outline: AlertCircle },
    'information-circle': { solid: Info, outline: Info },

    // UI icons
    'eye': { solid: Eye, outline: Eye },
    'eye-slash': { solid: EyeOff, outline: EyeOff },
    'user': { solid: User, outline: User },
    'envelope': { solid: Mail, outline: Mail },
    'lock-closed': { solid: Lock, outline: Lock },
    'magnifying-glass': { solid: Search, outline: Search },

    // Action icons
    'plus': { solid: Plus, outline: Plus },
    'minus': { solid: Minus, outline: Minus },
    'circle-plus': { solid: CirclePlus, outline: CirclePlus },
    'image': { solid: Image, outline: Image },

    // Navigation icons
    'chevron-down': { solid: ChevronDown, outline: ChevronDown },
    'chevron-up': { solid: ChevronUp, outline: ChevronUp },
    'chevron-left': { solid: ChevronLeft, outline: ChevronLeft },
    'chevron-right': { solid: ChevronRight, outline: ChevronRight },

    // Data icons
    'chart': { solid: BarChart, outline: BarChart },
    'grid': { solid: LayoutGrid, outline: LayoutGrid },
    'mailbox': { solid: Mailbox, outline: Mailbox },
    'user-round': { solid: UserRound, outline: UserRound },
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
      return { 'aria-hidden': 'true' as const };
    }
    return ariaLabel ? { 'aria-label': ariaLabel } : {};
  });
</script>

{#if IconComponent()}
  {@const Component = IconComponent()}
  <Component
    class={iconClasses}
    {...accessibilityProps()}
  />
{:else}
  <div
    class={twMerge('inline-block bg-muted rounded', iconClasses)}
    {...accessibilityProps()}
    title={`Missing icon: ${name}`}
  ></div>
{/if}
