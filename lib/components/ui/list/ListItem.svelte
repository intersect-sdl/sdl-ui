<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ListItemProps } from "./ListItem.types";
  import * as Card from "$lib/components/ui/card";
  import { cn } from "$lib/utils/cn.js";

  type Props = ListItemProps & {
    children: Snippet;
  };

  let {
    href,
    onclick,
    selected = false,
    typeof: typeofAttr,
    about,
    class: className,
    children,
  }: Props = $props();

  const cardClasses = $derived(
    cn(
      "focus-within:ring-ring transition-colors focus-within:ring-2 focus-within:ring-offset-2",
      selected ? "bg-accent/40 ring-ring ring-1" : "hover:bg-accent",
      className,
    ),
  );
</script>

<li typeof={typeofAttr} {about}>
  <Card.Root class={cardClasses}>
    <Card.Content class="p-4">
      {#if href}
        <a
          {href}
          {onclick}
          aria-current={selected ? "true" : undefined}
          class="block min-h-11 focus:outline-none"
        >
          {@render children()}
        </a>
      {:else}
        {@render children()}
      {/if}
    </Card.Content>
  </Card.Root>
</li>
