<script lang="ts">
  /**
   * `TreeView` - minimal accessible tree built from `Collapsible`-style
   * recursive `TreeNode` rows. The component is controlled: parents
   * supply `nodes`, `selectedId`, and an `onSelect` callback.
   *
   * Use the `icon` snippet to render a per-node lucide icon (the
   * `SystemBrowser` switches on `node.kind` to pick a Network /
   * Cpu / Server icon for ssn:System / sosa:Sensor / sosa:Platform).
   */
  import type { Snippet } from "svelte";
  import TreeNode from "./TreeNode.svelte";
  import type { TreeViewNode } from "./TreeView.types";
  import { cn } from "$lib/utils";

  type Props = {
    nodes: TreeViewNode[];
    selectedId?: string;
    defaultExpanded?: boolean;
    onSelect?: (node: TreeViewNode) => void;
    icon?: Snippet<[TreeViewNode]>;
    /** Accessible label for the tree role region (required by WAI-ARIA). */
    "aria-label"?: string;
    class?: string;
  };

  let {
    nodes,
    selectedId,
    defaultExpanded = true,
    onSelect,
    icon,
    "aria-label": ariaLabel = "Tree",
    class: className,
  }: Props = $props();
</script>

<ul role="tree" aria-label={ariaLabel} class={cn("space-y-0.5", className)}>
  {#each nodes as node (node.id)}
    <TreeNode
      {node}
      depth={0}
      {selectedId}
      {defaultExpanded}
      {onSelect}
      {icon}
    />
  {/each}
</ul>
