<script lang="ts">
  import type { Snippet } from "svelte";

  import * as Accordion from "$lib/components/ui/accordion";

  import PropertyList from "./PropertyList.svelte";
  import { setPropertyVisibility, type PropertyVisibility } from "./propertyVisibility";

  /**
   * Collapsed-by-default container for sparse / advanced properties.
   *
   * Auto-hides itself when every nested `<PropertyDisplay hideEmpty>`
   * resolves to nothing.
   */
  type Props = {
    title?: string;
    /** Pass-through class for the outermost wrapper. */
    class?: string;
    children: Snippet;
  };

  let { title = "More details", class: className = "", children }: Props = $props();

  let renderedCount = $state(0);

  const store: PropertyVisibility = {
    notify(rendered: boolean) {
      renderedCount += rendered ? 1 : -1;
      if (renderedCount < 0) renderedCount = 0;
    },
    get count() {
      return renderedCount;
    },
  };

  setPropertyVisibility(store);

  // Stable id for the accordion item so screen readers can navigate.
  const itemId = `more-${Math.random().toString(36).slice(2, 8)}`;
</script>

<div class="{renderedCount === 0 ? 'sr-only' : ''} {className}">
  <Accordion.Root type="single" collapsible class="w-full">
    <Accordion.Item value={itemId} class="border-none">
      <Accordion.Trigger class="min-h-11 text-sm font-medium">
        {title}
        {#if renderedCount > 0}
          <span class="text-muted-foreground ml-2 text-xs">({renderedCount})</span>
        {/if}
      </Accordion.Trigger>
      <Accordion.Content class="pt-2">
        <PropertyList>
          {@render children()}
        </PropertyList>
      </Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
</div>
