<script lang="ts">
  import { Code } from "lucide-svelte";

  import { Button } from "$lib/components/ui/button";
  import * as Tooltip from "$lib/components/ui/tooltip";

  import { getRdfMode } from "./rdfMode";

  /**
   * Standalone toggle button for the surrounding {@link RdfModeProvider}'s
   * predicate-visibility mode. Cycles through hover → always → off.
   *
   * Renders nothing if no provider is mounted (defensive — the default
   * store still exists but its `cycle` is a no-op).
   */

  type Props = {
    class?: string;
  };

  let { class: className = "" }: Props = $props();

  const store = getRdfMode();

  const tooltipText = $derived(
    store.value === "hover"
      ? "Predicates: hover to reveal — click to lock"
      : store.value === "always"
        ? "Predicates: always shown — click to hide"
        : "Predicates: hidden — click to enable hover",
  );
  const ariaPressed = $derived(store.value !== "off");
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button
          {...props}
          variant="ghost"
          size="icon"
          class="min-h-11 min-w-11 {className}"
          aria-label={tooltipText}
          aria-pressed={ariaPressed}
          onclick={() => store.cycle()}
        >
          <Code class="h-5 w-5" aria-hidden="true" />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>{tooltipText}</Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
