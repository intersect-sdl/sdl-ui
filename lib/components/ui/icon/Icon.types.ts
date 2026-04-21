/**
 * Icon size options
 */
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Icon color options
 */
export type IconColor = 'current' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'gray';

/**
 * Props interface for Icon component
 */
export interface IconProps {
  /**
   * The name of the icon (from the lucide-svelte icon set)
   * @see https://lucide.dev/icons/
   */
  name: string;
  
  /**
   * The size of the icon
   * @default 'md'
   */
  size?: IconSize;
  
  /**
   * The color of the icon
   * @default 'current'
   */
  color?: IconColor;
  
  /**
   * Whether the icon is solid or outline
   * @default false
   */
  solid?: boolean;
  
  /**
   * Aria label for accessibility
   */
  'aria-label'?: string;
  
  /**
   * Whether the icon is decorative (hide from screen readers)
   * @default false
   */
  decorative?: boolean;
  
  /**
   * Additional CSS classes to be applied
   */
  class?: string;
}
