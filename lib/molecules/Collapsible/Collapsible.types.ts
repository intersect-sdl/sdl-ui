/**
 * Types for Collapsible component
 */

export interface CollapsibleProps {
  /**
   * Whether the collapsible is open
   * @default false
   */
  open?: boolean;
  
  /**
   * Animation duration in seconds
   * @default 0.2
   */
  duration?: number;
  
  /**
   * CSS easing function for animation
   * @default 'ease'
   */
  easing?: string;
  
  /**
   * Additional CSS classes
   */
  class?: string;
}

export interface CollapsibleEvents {
  /**
   * Fired when the collapsible opens
   */
  open: void;
  
  /**
   * Fired when the collapsible closes
   */
  close: void;
}
