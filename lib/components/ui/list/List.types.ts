/**
 * Types for List component
 */

export type ListLayout = "list" | "grid" | "stack" | "inline";

export interface ListProps {
  /**
   * Section heading shown above the list (e.g. "Datasets").
   * Renders inside an h3.
   */
  title?: string;

  /**
   * Optional vocabulary/RDF term shown as a Badge in the list header
   * (e.g. "dcat:dataset").
   */
  vocabTerm?: string;

  /**
   * Layout for the list items.
   * - "list":   single-column traditional list (bordered, divided rows) — default
   * - "grid":   responsive 2-column grid of card-style items
   * - "stack":  single-column stack of card-style items (no dividers)
   * - "inline": horizontal wrap (chip/tag style)
   */
  layout?: ListLayout;

  /**
   * Empty-state text shown when no items are rendered.
   * @default "Nothing to show."
   */
  empty?: string;

  /**
   * Optional explicit id for the heading; defaults to an auto-generated id
   * used for aria-labelledby.
   */
  headingId?: string;

  /**
   * Additional CSS classes applied to the outer section.
   */
  class?: string;
}
