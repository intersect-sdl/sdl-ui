/**
 * Types for ListItem component
 */

export interface ListItemProps {
  /**
   * Optional href; when provided the item renders as a card-wrapped anchor.
   */
  href?: string;

  /**
   * Optional click handler; useful for SPA-style navigation alongside href.
   */
  onclick?: (event: MouseEvent) => void;

  /**
   * When true, the item is rendered with the selected/active visual state
   * and aria-current="true".
   */
  selected?: boolean;

  /**
   * RDFa typeof attribute for the wrapping element (e.g. "dcat:Dataset").
   */
  typeof?: string;

  /**
   * RDFa about attribute for the wrapping element (typically the resource URI).
   */
  about?: string;

  /**
   * Additional CSS classes applied to the Card root.
   */
  class?: string;
}
