<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Thin RDFa property wrapper.
   *
   * Emits an inline element carrying `property=` (predicate IRI/CURIE) so
   * view templates can stay free of scattered RDFa attributes.
   *
   * Either render a slot or pass `value` directly:
   *   <RdfaProperty property="dct:title" value={resource.title} />
   *   <RdfaProperty property="dct:title">{resource.title}</RdfaProperty>
   */
  type Props = {
    /** Predicate IRI/CURIE for `property=`. */
    property: string;
    /** Optional language tag (`xml:lang`) for the literal. */
    lang?: string;
    /** Optional datatype IRI/CURIE for typed literals. */
    datatype?: string;
    /** Optional `resource` attribute when the value is a URI reference. */
    resource?: string;
    /** Host element name. */
    as?: "span" | "a" | "p" | "div";
    /** Direct value to render as text content (alternative to slot). */
    value?: string | number | null;
    /** Pass-through class for the host element. */
    class?: string;
    /** href when `as="a"`. */
    href?: string;
    children?: Snippet;
  };

  let {
    property,
    lang,
    datatype,
    resource,
    as = "span",
    value,
    class: className = "",
    href,
    children,
  }: Props = $props();
</script>

{#if as === "a"}
  <a
    {property}
    {resource}
    {datatype}
    lang={lang}
    {href}
    class={className}
  >{#if children}{@render children()}{:else}{value ?? ""}{/if}</a>
{:else if as === "p"}
  <p
    {property}
    {resource}
    {datatype}
    lang={lang}
    class={className}
  >{#if children}{@render children()}{:else}{value ?? ""}{/if}</p>
{:else if as === "div"}
  <div
    {property}
    {resource}
    {datatype}
    lang={lang}
    class={className}
  >{#if children}{@render children()}{:else}{value ?? ""}{/if}</div>
{:else}
  <span
    {property}
    {resource}
    {datatype}
    lang={lang}
    class={className}
  >{#if children}{@render children()}{:else}{value ?? ""}{/if}</span>
{/if}
