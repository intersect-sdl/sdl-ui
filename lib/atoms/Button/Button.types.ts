/**
 * Variant types for button styling
 */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost';

/**
 * Size options for button dimensions
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Props interface for Button component
 */
export interface ButtonProps {
  /**
   * The visual style variant of the button
   * @default 'primary'
   */
  variant?: ButtonVariant;

  /**
   * The size of the button
   * @default 'md'
   */
  size?: ButtonSize;

  /**
   * Whether the button is in a loading state
   * @default false
   */
  loading?: boolean;

  /**
   * Whether the button is disabled
   * @default false
   */
  disabled?: boolean;

  /**
   * The type of the button
   * @default 'button'
   */
  type?: "button" | "submit" | "reset";

  /**
   * Additional CSS classes to be applied
   */
  class?: string;

  /**
   * Optional icon to display before the button content
   * @example 'M4 6h16M4 12h16m-7 6h7'
   */
  icon?: string;

  /**
   * Content of the button - can be a snippet or string
   */
  children?: import("svelte").Snippet;

  /**
   * Text content for the button (alternative to children)
   */
  text?: string;
  label?: string;

  /** The onclick event handler */
  onclick?: () => void;
}

/**
 * Events emitted by the Button component
 */
export interface ButtonEvents {
  /**
   * Click event handler
   */
  click: MouseEvent;
}

/**
 * Configuration for button variants
 */
export interface ButtonVariantConfig {
  base: string;
  hover: string;
  focus: string;
  disabled: string;
}
