<script lang="ts">
  import "$lib/components/components.css"
  import { Catalog } from '@sdl/rdf/vocab/dcat';

  // ui components
  import { Spinner } from "flowbite-svelte";
  import CatalogDetailView from '$lib/components/DataCatalog/views/CatalogDetailView.svelte'

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
  console.log(catalogPromise)
</script>

<div xmlns:dcat="http://www.w3.org/ns/dcat#" xmlns:dcterms="http://purl.org/dc/terms/">
{#await catalogPromise}
  <Spinner />
{:then catalog: Catalog}
  <CatalogDetailView catalog={catalog} />
{:catch error}
  <!-- promise was rejected -->
  <p>Something went wrong: {error.message}</p>
{/await}
</div>

<style>
</style>
