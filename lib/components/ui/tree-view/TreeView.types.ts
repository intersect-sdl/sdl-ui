/**
 * Generic tree-view data shape consumed by `TreeView` / `TreeNode`.
 *
 * Consumers (e.g. `SystemBrowser`) project their domain data — RDF
 * resources, files, folders — into this minimal hierarchy so the
 * primitive stays decoupled from any one ontology.
 */
export interface TreeViewNode {
  /** Stable identifier (typically the resource IRI). */
  id: string;
  /** Human-readable label rendered inside the row. */
  label: string;
  /** Optional rdf:type or domain discriminator the icon snippet can switch on. */
  kind?: string;
  /** Nested children. Leaf nodes omit the property or set `[]`. */
  children?: TreeViewNode[];
  /** Optional pass-through payload for consumer-specific data. */
  data?: unknown;
}
