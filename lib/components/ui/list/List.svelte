<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ListProps } from "./List.types";
  import { Badge } from "$lib/components/ui/badge";
  import { cn } from "$lib/utils/cn.js";

  type Props = ListProps & {
    /** Item rendering snippet; receives no arguments. */
    children?: Snippet;
  };

  let {
    title,
    vocabTerm,
    layout = "grid",
    empty = "Nothing to show.",
    headingId,
    class: className,
    children,
  }: Props = $props();

  // Stable, deterministic id for aria-labelledby when no explicit id is given.
  // (Using $props.id() requires Svelte 5; $id() is the canonical helper.)
  const autoId = $props.id();
  const labelId = $derived(headingId ?? `list-${autoId}-heading`);

  const layoutClasses: Record<NonNullable<ListProps["layout"]>, string> = {
    grid: "grid gap-3 sm:grid-cols-2",
    stack: "grid gap-3",
    inline: "flex flex-wrap gap-3",
  };

  const isEmpty = $derived(!children);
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
    <ul role="list" class={layoutClasses[layout]}>
      {@render children()}
    </ul>
  {:else if isEmpty}
    <p role="status" class="text-muted-foreground text-sm">{empty}</p>
  {/if}
</section>
