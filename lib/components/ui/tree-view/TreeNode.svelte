<script lang="ts">
  /**
   * `TreeNode` - recursive collapsible row used inside a `TreeView`.
   *
   * Each node renders a chevron toggle when it has children, an icon
   * slot (typically a lucide-svelte icon for the rdf:type), and a
   * label button that selects the node. Selection is communicated up
   * via `onSelect`; expansion is local state. The component is purely
   * presentational - the parent supplies the data tree and selection
   * cursor.
   */
  import type { Snippet } from "svelte";
  import ChevronRight from "lucide-svelte/icons/chevron-right";
  import ChevronDown from "lucide-svelte/icons/chevron-down";
  import { cn } from "$lib/utils";
  import type { TreeViewNode } from "./TreeView.types";
  import Self from "./TreeNode.svelte";

  type Props = {
    node: TreeViewNode;
    depth?: number;
    selectedId?: string;
    defaultExpanded?: boolean;
    onSelect?: (node: TreeViewNode) => void;
    icon?: Snippet<[TreeViewNode]>;
  };

  let {
    node,
    depth = 0,
    selectedId,
    defaultExpanded = true,
    onSelect,
    icon,
  }: Props = $props();

  let expanded = $state(defaultExpanded);
  const hasChildren = $derived((node.children?.length ?? 0) > 0);
  const isSelected = $derived(selectedId === node.id);
</script>

<li role="treeitem" aria-expanded={hasChildren ? expanded : undefined} aria-selected={isSelected}>
  <div
    class={cn(
      "group flex items-center gap-1 rounded-sm px-1 py-1 text-sm",
      isSelected && "bg-accent text-accent-foreground",
      !isSelected && "hover:bg-accent/50",
    )}
    style:padding-left={`${depth * 0.75 + 0.25}rem`}
  >
    {#if hasChildren}
      <button
        type="button"
        class="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm hover:bg-accent"
        aria-label={expanded ? `Collapse ${node.label}` : `Expand ${node.label}`}
        onclick={(e) => {
          e.stopPropagation();
          expanded = !expanded;
        }}
      >
        {#if expanded}
          <ChevronDown class="h-3.5 w-3.5" />
        {:else}
          <ChevronRight class="h-3.5 w-3.5" />
        {/if}
      </button>
    {:else}
      <span class="inline-block h-5 w-5 shrink-0" aria-hidden="true"></span>
    {/if}

    {#if icon}
      <span class="flex h-5 w-5 shrink-0 items-center justify-center text-muted-foreground">
        {@render icon(node)}
      </span>
    {/if}

    <button
      type="button"
      class="flex-1 truncate text-left"
      title={node.label}
      onclick={() => onSelect?.(node)}
    >
      {node.label}
    </button>
  </div>

  {#if hasChildren && expanded}
    <ul role="group" class="space-y-0.5">
      {#each node.children ?? [] as child (child.id)}
        <Self
          node={child}
          depth={depth + 1}
          {selectedId}
          {defaultExpanded}
          {onSelect}
          {icon}
        />
      {/each}
    </ul>
  {/if}
</li>
