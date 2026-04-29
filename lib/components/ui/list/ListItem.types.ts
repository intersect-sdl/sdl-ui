/**
 * Types for ListItem component
 */

export interface ListItemProps {
  /**
   * Optional href; when provided the item renders as an anchor (using the
   * shadcn Item primitive's `child` snippet) so it picks up Item's built-in
   * `[a]:hover` styling.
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
   * Visual variant passed through to shadcn Item.
   * Falls back to the default supplied by the parent List, then "outline".
   */
  variant?: "default" | "outline" | "muted";

  /**
   * Size passed through to shadcn Item.
   * Falls back to the default supplied by the parent List, then "default".
   */
  size?: "default" | "sm" | "xs";

  /**
   * RDFa typeof attribute for the rendered element (e.g. "dcat:Dataset").
   */
  typeof?: string;

  /**
   * RDFa about attribute for the rendered element (typically the resource URI).
   */
  about?: string;

  /**
   * Additional CSS classes applied to the Item root.
   */
  class?: string;
}
