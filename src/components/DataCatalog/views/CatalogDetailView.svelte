<script lang="ts">
  import { Catalog } from "@sdl/rdf/vocab/dcat";
  let { catalog }: { catalog: Catalog } = $props();

  import CatalogItemView from "./CatalogItemView.svelte";
  import DatasetItemView from "./DatasetItemView.svelte";
</script>

<article typeof="dcat:Catalog" about={catalog.uri}>
  <h2 property="dct:title">{catalog.title}</h2>
  <p property="dct:description">{catalog.description}</p>
  {#if catalog.catalog && catalog.catalog.length > 0}
    <h3>Catalogs</h3>
    <ul>
      {#each catalog.catalog as c: Catalog, i}
        <li>
          <CatalogItemView bind:catalog={catalog.catalog[i]} />
        </li>
      {/each}
    </ul>
  {/if}
  {#if catalog.dataset && catalog.dataset.length > 0}
    <h3>Datasets</h3>
    <ul>
      {#each catalog.dataset as dataset, i}
        <li>
          <DatasetItemView bind:dataset={catalog.dataset[i]} />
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

<style>
</style>
