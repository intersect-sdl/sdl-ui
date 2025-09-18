/**
 * Label size options
 */
export type LabelSize = 'sm' | 'md' | 'lg';

/**
 * Props interface for Label component
 */
export interface LabelProps {
  /**
   * The size of the label
   * @default 'md'
   */
  size?: LabelSize;
  
  /**
   * Whether the label is for a required field
   * @default false
   */
  required?: boolean;
  
  /**
   * The for attribute to associate with an input
   */
  for?: string;
  
  /**
   * Additional CSS classes to be applied
   */
  class?: string;
  
  /**
   * Label text content
   */
  children?: any;
}
