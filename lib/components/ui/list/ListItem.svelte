<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ListItemProps } from "./ListItem.types";
  import * as Item from "$lib/components/ui/item";
  import { cn } from "$lib/utils/cn.js";
  import { getListContext } from "./context.js";

  type Props = ListItemProps & {
    children: Snippet;
  };

  let {
    href,
    onclick,
    selected = false,
    variant,
    size,
    typeof: typeofAttr,
    about,
    class: className,
    children,
  }: Props = $props();

  const ctx = getListContext();
  const resolvedVariant = $derived(variant ?? ctx?.variant ?? "outline");
  const resolvedSize = $derived(size ?? ctx?.size ?? "default");

  const itemClass = $derived(
    cn(
      selected && "bg-accent/40 ring-ring ring-1",
      className,
    ),
  );
</script>

{#snippet asLink({ props }: { props: Record<string, unknown> & { children?: Snippet } })}
  <a
    {href}
    {onclick}
    aria-current={selected ? "true" : undefined}
    typeof={typeofAttr}
    {about}
    {...props}
  >
    {@render props.children?.()}
  </a>
{/snippet}

{#if href}
  <Item.Root
    variant={resolvedVariant}
    size={resolvedSize}
    class={itemClass}
    role="listitem"
    child={asLink}
  >
    {@render children()}
  </Item.Root>
{:else}
  <Item.Root
    variant={resolvedVariant}
    size={resolvedSize}
    class={itemClass}
    role="listitem"
    typeof={typeofAttr}
    {about}
  >
    {@render children()}
  </Item.Root>
{/if}

