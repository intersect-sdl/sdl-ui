/**
 * Spinner size options
 */
export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Spinner color options
 */
export type SpinnerColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'gray' | 'white';

/**
 * Props interface for Spinner component
 */
export interface SpinnerProps {
  /**
   * The size of the spinner
   * @default 'md'
   */
  size?: SpinnerSize;
  
  /**
   * The color of the spinner
   * @default 'primary'
   */
  color?: SpinnerColor;
  
  /**
   * Aria label for accessibility
   * @default 'Loading'
   */
  'aria-label'?: string;
  
  /**
   * Additional CSS classes to be applied
   */
  class?: string;
}
