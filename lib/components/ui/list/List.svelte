<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ListLayout, ListProps } from "./List.types";
  import { Badge } from "$lib/components/ui/badge";
  import { cn } from "$lib/utils/cn.js";
  import { setListContext, type ListContextValue } from "./context.js";

  type Props = ListProps & {
    /** Item rendering snippet; receives no arguments. */
    children?: Snippet;
  };

  let {
    title,
    vocabTerm,
    layout = "list",
    empty = "Nothing to show.",
    headingId,
    class: className,
    children,
  }: Props = $props();

  // Stable, deterministic id for aria-labelledby when no explicit id is given.
  const autoId = $props.id();
  const labelId = $derived(headingId ?? `list-${autoId}-heading`);

  const layoutContainerClasses: Record<ListLayout, string> = {
    // Traditional single-column list: bordered container with dividers between rows.
    // Items use Item variant="default" (borderless) so the container owns the chrome.
    list: "bg-card divide-border divide-y overflow-hidden rounded-md border",
    // Card-style items in a responsive 2-col grid.
    grid: "grid gap-3 sm:grid-cols-2",
    // Card-style items stacked in a single column.
    stack: "grid gap-3",
    // Chip/tag wrap.
    inline: "flex flex-wrap gap-2",
  };

  const layoutDefaults: Record<ListLayout, ListContextValue> = {
    list: { variant: "default", size: "default" },
    grid: { variant: "outline", size: "default" },
    stack: { variant: "outline", size: "default" },
    inline: { variant: "muted", size: "sm" },
  };

  // Push variant/size defaults down to ListItem children via context.
  setListContext(layoutDefaults[layout]);
</script>

<section aria-labelledby={title ? labelId : undefined} class={cn("space-y-3", className)}>
  {#if title}
    <header class="flex items-center justify-between gap-2">
      <h3 id={labelId} class="text-lg font-semibold">{title}</h3>
      {#if vocabTerm}
        <Badge variant="outline" class="font-mono text-xs">{vocabTerm}</Badge>
      {/if}
    </header>
  {/if}

  {#if children}
    <div role="list" class={layoutContainerClasses[layout]}>
      {@render children()}
    </div>
  {:else}
    <p role="status" class="text-muted-foreground text-sm">{empty}</p>
  {/if}
</section>

