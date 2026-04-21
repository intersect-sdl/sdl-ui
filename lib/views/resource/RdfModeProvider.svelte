<script lang="ts">
  import type { Snippet } from "svelte";
  import { onMount } from "svelte";
  import { Code } from "lucide-svelte";

  import { Button } from "$lib/components/ui/button";
  import * as Tooltip from "$lib/components/ui/tooltip";

  import { nextMode, setRdfMode, type RdfMode, type RdfModeStore } from "./rdfMode";

  type Props = {
    initial?: RdfMode;
    storageKey?: string;
    /** Render the optional toggle button inline. Defaults to true. */
    showToggle?: boolean;
    children: Snippet;
    /**
     * Snippet that receives the toggle button so the host page can
     * place it anywhere (e.g. in the page header). When provided,
     * `showToggle` is ignored.
     */
    toggle?: Snippet<[{ button: Snippet }]>;
  };

  let {
    initial = "hover",
    storageKey = "sdl-ui:rdf-mode",
    showToggle = true,
    children,
    toggle,
  }: Props = $props();

  // Initial value is captured intentionally; subsequent updates flow
  // through `store.set` so the consumer doesn't need a reactive prop.
  // svelte-ignore state_referenced_locally
  let mode = $state<RdfMode>(initial);

  const store: RdfModeStore = {
    get value() {
      return mode;
    },
    set(next: RdfMode) {
      mode = next;
      persist(next);
    },
    cycle() {
      this.set(nextMode(mode));
    },
  };

  setRdfMode(store);

  function persist(value: RdfMode) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(storageKey, value);
    } catch {
      // noop — private mode etc.
    }
  }

  onMount(() => {
    try {
      const saved = window.localStorage.getItem(storageKey) as RdfMode | null;
      if (saved === "hover" || saved === "always" || saved === "off") {
        mode = saved;
      }
    } catch {
      // noop
    }
  });

  const labels: Record<RdfMode, string> = {
    hover: "Show RDF predicates on hover",
    always: "Always show RDF predicates",
    off: "Hide RDF predicates",
  };
</script>

{#snippet toggleButton()}
  <Tooltip.Provider>
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet child({ props })}
          <Button
            {...props}
            variant="ghost"
            size="icon"
            class="min-h-11 min-w-11"
            aria-label={labels[mode]}
            aria-pressed={mode !== "off"}
            onclick={() => store.cycle()}
          >
            <Code
              class="h-4 w-4 {mode === 'always'
                ? 'text-primary'
                : mode === 'hover'
                  ? 'text-muted-foreground'
                  : 'text-muted-foreground/40'}"
              aria-hidden="true"
            />
          </Button>
        {/snippet}
      </Tooltip.Trigger>
      <Tooltip.Content>{labels[mode]}</Tooltip.Content>
    </Tooltip.Root>
  </Tooltip.Provider>
{/snippet}

{#if toggle}
  {@render toggle({ button: toggleButton })}
{:else if showToggle}
  {@render toggleButton()}
{/if}

{@render children()}
