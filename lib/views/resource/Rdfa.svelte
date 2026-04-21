<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Thin RDFa resource wrapper.
   *
   * Emits an element carrying `typeof` (RDF type IRI/CURIE) and `about`
   * (subject IRI), keeping RDFa attributes contained so view templates
   * stay declarative.
   *
   * Defaults to `<div>` but the host tag is configurable via `as`.
   */
  type Props = {
    /** RDF type IRI/CURIE for `typeof=`. */
    type: string;
    /** Subject IRI for `about=`. */
    about: string;
    /** Host element name. Use `article`, `section`, `li`, etc. as appropriate. */
    as?: "div" | "article" | "section" | "li" | "span";
    /** Pass-through class for the host element. */
    class?: string;
    /** Optional id for the host element (useful for in-page navigation). */
    id?: string;
    children?: Snippet;
  };

  let {
    type,
    about,
    as = "div",
    class: className = "",
    id,
    children,
  }: Props = $props();
</script>

{#if as === "article"}
  <article typeof={type} {about} {id} class={className}>{@render children?.()}</article>
{:else if as === "section"}
  <section typeof={type} {about} {id} class={className}>{@render children?.()}</section>
{:else if as === "li"}
  <li typeof={type} {about} {id} class={className}>{@render children?.()}</li>
{:else if as === "span"}
  <span typeof={type} {about} {id} class={className}>{@render children?.()}</span>
{:else}
  <div typeof={type} {about} {id} class={className}>{@render children?.()}</div>
{/if}
