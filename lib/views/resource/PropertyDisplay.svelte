<script lang="ts">
  import { onDestroy, onMount } from "svelte";

  import { Badge } from "$lib/components/ui/badge";
  import * as Tooltip from "$lib/components/ui/tooltip";

  import { getPredicate } from "$lib/views/predicates";
  import { getRdfMode } from "./rdfMode";
  import { getPropertyVisibility } from "./propertyVisibility";
  import { normalizeValues, type NormalizedValue } from "./normalizeValues";

  /**
   * Read-only display of a single RDF predicate-value pair.
   *
   * Renders a `<dt>` (label + predicate `Badge`) followed by a `<dd>`
   * carrying RDFa attributes (`property`, `lang`, `datatype`,
   * `resource`). When the value is empty and `hideEmpty` is set, the
   * component renders nothing at all.
   */

  type As = "text" | "link" | "date" | "uri" | "lang" | "html";

  type Props = {
    /** Lookup key into the predicate registry, e.g. `"publisher"`. */
    key?: string;
    label?: string;
    predicate?: string;
    value: unknown;
    as?: As;
    href?: string;
    multivalued?: boolean;
    hideEmpty?: boolean;
    /** Tooltip text for the predicate badge (defaults to full IRI). */
    description?: string;
    /** Pass-through class for the `<dd>` element. */
    class?: string;
  };

  let {
    key,
    label,
    predicate,
    value,
    as,
    href,
    multivalued,
    hideEmpty = false,
    description,
    class: className = "",
  }: Props = $props();

  const meta = $derived(key ? getPredicate(key) : undefined);

  const resolvedLabel = $derived(label ?? meta?.label ?? key ?? "Property");
  const resolvedPredicate = $derived(predicate ?? meta?.predicate ?? "");
  const resolvedAs = $derived<As>(as ?? meta?.as ?? "text");
  const resolvedMultivalued = $derived(multivalued ?? meta?.multivalued ?? false);
  const resolvedDescription = $derived(description ?? meta?.description ?? meta?.iri ?? resolvedPredicate);

  const values = $derived<NormalizedValue[]>(normalizeValues(value));
  const isEmpty = $derived(values.length === 0);
  const renders = $derived(!(hideEmpty && isEmpty));

  const visibility = getPropertyVisibility();
  let lastRenders: boolean | undefined;
  $effect(() => {
    if (!visibility) return;
    if (lastRenders === renders) return;
    lastRenders = renders;
    visibility.notify(renders);
  });
  onDestroy(() => {
    if (visibility && lastRenders) visibility.notify(false);
  });

  const rdfMode = getRdfMode();

  const badgeClass = $derived(
    rdfMode.value === "always"
      ? "ml-2 font-mono text-xs"
      : rdfMode.value === "off"
        ? "hidden"
        : "ml-2 font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100",
  );

  function buildHref(v: NormalizedValue): string | undefined {
    if (href) return href;
    if (v.resource) return v.resource;
    if (resolvedAs === "link" || resolvedAs === "uri") {
      // Treat the literal as an IRI when it parses as one.
      try {
        new URL(v.text);
        return v.text;
      } catch {
        return undefined;
      }
    }
    return undefined;
  }
</script>

{#if renders}
  <dt class="group flex items-baseline gap-2 text-sm font-medium text-muted-foreground">
    <span>{resolvedLabel}</span>
    {#if resolvedPredicate && rdfMode.value !== "off"}
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <Badge {...props} variant="outline" class={badgeClass}>
                {resolvedPredicate}
              </Badge>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>{resolvedDescription}</Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    {/if}
  </dt>

  <dd class="text-sm text-foreground {className}">
    {#if isEmpty}
      <span class="text-muted-foreground italic">—</span>
    {:else if resolvedMultivalued || values.length > 1}
      <ul role="list" class="flex flex-wrap gap-x-3 gap-y-1">
        {#each values as v, i (i)}
          <li
            property={resolvedPredicate || undefined}
            lang={v.lang}
            datatype={v.datatype}
            resource={v.resource}
          >
            {#if resolvedAs === "link" || resolvedAs === "uri"}
              {@const link = buildHref(v)}
              {#if link}
                <a href={link} class="underline-offset-2 hover:underline focus-visible:underline">
                  {v.text}
                </a>
              {:else}
                {v.text}
              {/if}
            {:else if resolvedAs === "date"}
              <time datetime={v.text}>{v.text}</time>
            {:else}
              {v.text}
            {/if}
          </li>
        {/each}
      </ul>
    {:else}
      {@const v = values[0]}
      {#if resolvedAs === "link" || resolvedAs === "uri"}
        {@const link = buildHref(v)}
        {#if link}
          <a
            property={resolvedPredicate || undefined}
            resource={v.resource}
            href={link}
            lang={v.lang}
            class="underline-offset-2 hover:underline focus-visible:underline"
          >{v.text}</a>
        {:else}
          <span
            property={resolvedPredicate || undefined}
            lang={v.lang}
            datatype={v.datatype}
            resource={v.resource}
          >{v.text}</span>
        {/if}
      {:else if resolvedAs === "date"}
        <time
          property={resolvedPredicate || undefined}
          datatype={v.datatype ?? "xsd:dateTime"}
          datetime={v.text}
        >{v.text}</time>
      {:else}
        <span
          property={resolvedPredicate || undefined}
          lang={v.lang}
          datatype={v.datatype}
          resource={v.resource}
        >{v.text}</span>
      {/if}
    {/if}
  </dd>
{/if}
