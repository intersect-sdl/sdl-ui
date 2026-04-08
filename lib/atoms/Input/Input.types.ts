/**
 * Input variant types for different styling
 */
export type InputVariant = 'default' | 'error' | 'success';

/**
 * Input size options
 */
export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Input type options
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

/**
 * Props interface for Input component
 */
export interface InputProps {
  /**
   * The visual style variant of the input
   * @default 'default'
   */
  variant?: InputVariant;
  
  /**
   * The size of the input
   * @default 'md'
   */
  size?: InputSize;
  
  /**
   * The type of the input
   * @default 'text'
   */
  type?: InputType;
  
  /**
   * The input value
   */
  value?: string;
  
  /**
   * Placeholder text for the input
   */
  placeholder?: string;
  
  /**
   * Whether the input is disabled
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Whether the input is readonly
   * @default false
   */
  readonly?: boolean;
  
  /**
   * Whether the input is required
   * @default false
   */
  required?: boolean;
  
  /**
   * The name attribute for the input
   */
  name?: string;
  
  /**
   * The id attribute for the input
   */
  id?: string;
  
  /**
   * Autocomplete attribute
   */
  autocomplete?: string;
  
  /**
   * Aria label for accessibility
   */
  'aria-label'?: string;
  
  /**
   * Aria described by for accessibility
   */
  'aria-describedby'?: string;
  
  /**
   * Additional CSS classes to be applied
   */
  class?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Help text to display
   */
  helpText?: string;

  /**
   * Native input event handler
   */
  oninput?: (event: Event) => void;

  /**
   * Native change event handler
   */
  onchange?: (event: Event) => void;

  /**
   * Native focus event handler
   */
  onfocus?: (event: FocusEvent) => void;

  /**
   * Native blur event handler
   */
  onblur?: (event: FocusEvent) => void;
}
