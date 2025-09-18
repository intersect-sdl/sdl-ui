/**
 * Typography variant options
 */
export type TypographyVariant = 
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'body1' | 'body2' | 'caption' | 'overline'
  | 'subtitle1' | 'subtitle2';

/**
 * Typography weight options
 */
export type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold';

/**
 * Typography color options
 */
export type TypographyColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'gray' | 'inherit';

/**
 * Typography alignment options
 */
export type TypographyAlign = 'left' | 'center' | 'right' | 'justify';

/**
 * Props interface for Typography component
 */
export interface TypographyProps {
  /**
   * The typography variant to use
   * @default 'body1'
   */
  variant?: TypographyVariant;
  
  /**
   * The HTML element to render
   * If not provided, will be inferred from variant
   */
  element?: keyof HTMLElementTagNameMap;
  
  /**
   * Font weight of the text
   * @default 'normal'
   */
  weight?: TypographyWeight;
  
  /**
   * Color of the text
   * @default 'inherit'
   */
  color?: TypographyColor;
  
  /**
   * Text alignment
   * @default 'left'
   */
  align?: TypographyAlign;
  
  /**
   * Whether to truncate text with ellipsis
   * @default false
   */
  truncate?: boolean;
  
  /**
   * Additional CSS classes to be applied
   */
  class?: string;
  
  /**
   * Content to be rendered
   */
  children?: any;
}
