/**
 * Types for List component
 */

export interface ListProps {
  /**
   * Optional header text for the list
   */
  header?: string;
  
  /**
   * List items to display
   */
  items?: unknown[];
  
  /**
   * Whether to display the list horizontally
   * @default false
   */
  inline?: boolean;
  
  /**
   * Additional CSS classes
   */
  class?: string;
}
