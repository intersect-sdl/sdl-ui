<script lang="ts">
  import { fetchCatalog } from "$lib/api/dcat";
  import { Catalog, Dataset, Resource } from "@sdl/rdf/vocab/dcat";

  // ui components
  import { Spinner } from "flowbite-svelte";

  //let { subject_uri } = $props();

  console.log("foo");

  const catalogPromise = fetchCatalog();
</script>

{#await catalogPromise}
  <Spinner />
{:then catalog: Catalog}
  <article typeof="dcat:Catalog" about={catalog.uri}>
    <h2 property="dct:title">Catalog Title: {catalog.getTitle()}</h2>
    <p property="dct:description">{catalog.getDescription()}</p>
    {#if catalog.catalog && catalog.catalog.length > 0}
      <h3>Catalogs</h3>
      <ul>
        {#each catalog.catalog as c}
          <li>
            <strong>{c.uri}</strong> — {c.getTitle()}
          </li>
        {/each}
      </ul>
    {/if}
    {#if catalog.dataset && catalog.dataset.length > 0}
      <h3>Datasets</h3>
      <ul>
        {#each catalog.dataset as dataset: Dataset}
          <li>
            <strong>{dataset.uri}</strong> — {dataset.getTitle()}
          </li>
        {/each}
      </ul>
    {/if}
    {#if catalog.resource && catalog.recource.length > 0}
      <h3>Resources</h3>
      <ul>
        {#each catalog.resource as resource: Resource}
          <li>
            <strong>{resource.uri}</strong> — {resource.getTitle()}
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
