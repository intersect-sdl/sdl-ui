<script lang="ts">
  import { List, ListItem } from "./index.js";
  import type { ListProps } from "./List.types.js";
  import type { ListItemProps } from "./ListItem.types.js";

  type DemoItem = {
    title: string;
    href?: string;
    description?: string;
    selected?: boolean;
  };

  interface Props {
    title?: string;
    vocabTerm?: string;
    layout?: ListProps["layout"];
    empty?: string;
    items?: DemoItem[];
    showDescriptions?: boolean;
    /** Override the variant inherited from the parent List layout. */
    itemVariant?: ListItemProps["variant"];
    /** Override the size inherited from the parent List layout. */
    itemSize?: ListItemProps["size"];
  }

  let {
    title = "Datasets",
    vocabTerm = "dcat:dataset",
    layout = "list",
    empty = "Nothing to show.",
    items = [],
    showDescriptions = false,
    itemVariant,
    itemSize,
  }: Props = $props();
</script>

<div class="w-full max-w-3xl">
  <List {title} {vocabTerm} {layout} {empty}>
    {#if items.length > 0}
      {#each items as item (item.title)}
        <ListItem
          href={item.href}
          selected={item.selected}
          variant={itemVariant}
          size={itemSize}
        >
          <div class="space-y-1">
            <span class="block font-medium">{item.title}</span>
            {#if showDescriptions && item.description}
              <p class="text-muted-foreground text-sm">{item.description}</p>
            {/if}
          </div>
        </ListItem>
      {/each}
    {/if}
  </List>
</div>
