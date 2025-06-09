<script lang="ts">
  import { Catalog } from '@sdl/rdf/vocab/dcat';

  // ui components
  import { Spinner } from "flowbite-svelte";

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
</script>

{#await catalogPromise}
  <Spinner />
{:then catalog: Catalog}
  <article typeof="dcat:Catalog" about={catalog.uri}>
    <h2 property="dct:title">{catalog.title}</h2>
    <p property="dct:description">{catalog.description}</p>
    {#if catalog.catalog && catalog.catalog.length > 0}
      <h3>Catalogs</h3>
      <ul>
        {#each catalog.catalog as c: Catalog}
          <li>
            <strong>{c.uri}</strong> — {c.title}
          </li>
        {/each}
      </ul>
    {/if}
    {#if catalog.dataset && catalog.dataset.length > 0}
      <h3>Datasets</h3>
      <ul>
        {#each catalog.dataset as dataset}
          <li>
            <strong>{dataset.uri}</strong> — {dataset.title}
          </li>
        {/each}
      </ul>
    {/if}
    {#if catalog.resource && catalog.resource.length > 0}
      <h3>Resources</h3>
      <ul>
        {#each catalog.resource as resource}
          <li>
            <strong>{resource.uri}</strong> — {resource.title}
          </li>
        {/each}
      </ul>
    {/if}
  </article>
{:catch error}
  <!-- promise was rejected -->
  <p>Something went wrong: {error.message}</p>
{/await}
<div></div>

<style>
</style>
