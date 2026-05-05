<script lang="ts" module>
  /**
   * Description of one selectable resource. The picker is
   * deliberately decoupled from `@sdl/rdf` so it can be exercised in
   * Storybook with plain fixtures and so consumers can drive it from
   * any source (SPARQL `SELECT`, HATEOAS `GET`, in-memory list).
   */
  export type ResourceOption = {
    /** Resource IRI — returned as the bound `value`. */
    iri: string;
    /** Human-readable label (typically `dct:title` / `rdfs:label`). */
    label: string;
    /** Optional secondary line shown beneath the label. */
    description?: string;
    /** Optional CURIE / type hint shown as a trailing badge. */
    typeHint?: string;
  };

  /**
   * Async query function. Receives the current search string and a
   * cancellation `AbortSignal`. Must return a list of options
   * matching the query, ordered by relevance. Should resolve to an
   * empty array (not throw) for no-match cases.
   *
   * Implementations typically run a typed SPARQL query like
   * `?s a <classIri> ; rdfs:label ?l . FILTER CONTAINS(LCASE(?l), …)`
   * and project results into `ResourceOption`. See
   * `planning/designs/ux/editing-primitives.md` §4.
   */
  export type ResourceQuery = (
    search: string,
    signal: AbortSignal,
  ) => Promise<ResourceOption[]>;
</script>

<script lang="ts">
  import { Check, ChevronsUpDown, Loader2, X } from "lucide-svelte";

  import { Badge } from "$lib/components/ui/badge";
  import { Button } from "$lib/components/ui/button";
  import * as Command from "$lib/components/ui/command";
  import * as Popover from "$lib/components/ui/popover";
  import { cn } from "$lib/utils";

  /**
   * Typed resource picker. Wraps shadcn `Command` inside a
   * `Popover` to provide a Combobox over an async query function.
   *
   * Used wherever a field expects an IRI of a specific class
   * (`dcat:DataService`, `sosa:ObservableProperty`, `prov:Activity`,
   * …). See `planning/designs/ux/editing-primitives.md` §4.
   *
   * The picker is *controlled*: the parent owns the `value` (and
   * the optional `selected` cache used to render the trigger label
   * before a fresh query has run). On selection the picker calls
   * `onChange(option)` so the parent can update both bindings in
   * one shot.
   */

  type Props = {
    /** Currently selected IRI (single-value picker). */
    value?: string;
    /**
     * Cached label/typeHint for the current `value`. Avoids a
     * mandatory query just to render the trigger label after a
     * page reload.
     */
    selected?: ResourceOption;
    /** Async lookup. */
    query: ResourceQuery;
    /** Trigger placeholder when nothing is selected. */
    placeholder?: string;
    /** Search input placeholder. */
    searchPlaceholder?: string;
    /** Empty-result message. */
    emptyText?: string;
    /** Pass-through stable id for `<button>` (label association). */
    id?: string;
    /** Disable the trigger. */
    disabled?: boolean;
    /** ARIA label for the trigger when no visible label exists. */
    ariaLabel?: string;
    /** Whether to render a clear (×) button when a value is set. */
    clearable?: boolean;
    /** Pass-through class for the trigger. */
    class?: string;
    /** Called whenever an option is picked (or cleared with `null`). */
    onChange?: (option: ResourceOption | null) => void;
  };

  let {
    value = $bindable(),
    selected = $bindable(),
    query,
    placeholder = "Select resource…",
    searchPlaceholder = "Search…",
    emptyText = "No results.",
    id,
    disabled = false,
    ariaLabel,
    clearable = true,
    class: className = "",
    onChange,
  }: Props = $props();

  let open = $state(false);
  let search = $state("");
  let options = $state<ResourceOption[]>([]);
  let loading = $state(false);
  let error = $state<string | undefined>(undefined);

  let activeController: AbortController | undefined;

  /** Re-query whenever the popover opens or the search string changes. */
  $effect(() => {
    if (!open) return;
    // capture deps
    const term = search;
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    loading = true;
    error = undefined;
    query(term, controller.signal)
      .then((next) => {
        if (controller.signal.aborted) return;
        options = next;
      })
      .catch((e: unknown) => {
        if (controller.signal.aborted) return;
        error = e instanceof Error ? e.message : "Lookup failed";
        options = [];
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        loading = false;
      });
  });

  function pick(opt: ResourceOption) {
    value = opt.iri;
    selected = opt;
    onChange?.(opt);
    open = false;
    search = "";
  }

  function clear(e: MouseEvent) {
    e.stopPropagation();
    value = undefined;
    selected = undefined;
    onChange?.(null);
  }

  const triggerLabel = $derived(
    selected?.label ?? (value ? value : placeholder),
  );
  const triggerLabelClass = $derived(
    selected || value ? "truncate" : "truncate text-muted-foreground",
  );
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        type="button"
        variant="outline"
        role="combobox"
        aria-expanded={open}
        aria-label={ariaLabel}
        {id}
        {disabled}
        class={cn("w-full justify-between", className)}
      >
        <span class={triggerLabelClass}>{triggerLabel}</span>
        <span class="ml-2 flex shrink-0 items-center gap-1">
          {#if selected?.typeHint}
            <Badge variant="outline" class="font-mono text-xs">
              {selected.typeHint}
            </Badge>
          {/if}
          {#if clearable && value}
            <span
              role="button"
              tabindex="0"
              aria-label="Clear selection"
              class="inline-flex size-5 items-center justify-center rounded-sm opacity-60 hover:opacity-100"
              onclick={clear}
              onkeydown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  clear(e as unknown as MouseEvent);
                }
              }}
            >
              <X class="size-3.5" />
            </span>
          {/if}
          <ChevronsUpDown class="size-4 opacity-50" aria-hidden="true" />
        </span>
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-[--bits-popover-anchor-width] p-0" align="start">
    <Command.Root shouldFilter={false}>
      <Command.Input
        placeholder={searchPlaceholder}
        bind:value={search}
      />
      <Command.List>
        {#if loading}
          <div
            role="status"
            aria-live="polite"
            class="flex items-center gap-2 p-3 text-sm text-muted-foreground"
          >
            <Loader2 class="size-4 animate-spin" aria-hidden="true" />
            <span>Searching…</span>
          </div>
        {:else if error}
          <div role="alert" class="p-3 text-sm text-destructive">{error}</div>
        {:else if options.length === 0}
          <Command.Empty>{emptyText}</Command.Empty>
        {:else}
          <Command.Group>
            {#each options as opt (opt.iri)}
              <Command.Item value={opt.iri} onSelect={() => pick(opt)}>
                <Check
                  class={cn(
                    "size-4",
                    value === opt.iri ? "opacity-100" : "opacity-0",
                  )}
                  aria-hidden="true"
                />
                <div class="flex min-w-0 flex-col">
                  <span class="truncate text-sm">{opt.label}</span>
                  {#if opt.description}
                    <span class="truncate text-xs text-muted-foreground">
                      {opt.description}
                    </span>
                  {/if}
                </div>
                {#if opt.typeHint}
                  <Badge variant="outline" class="ml-auto font-mono text-xs">
                    {opt.typeHint}
                  </Badge>
                {/if}
              </Command.Item>
            {/each}
          </Command.Group>
        {/if}
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
