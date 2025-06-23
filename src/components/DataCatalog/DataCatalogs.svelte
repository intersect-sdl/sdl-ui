<script lang="ts">
  import "$lib/components/components.css"
  import { Catalog } from '@sdl/rdf/vocab/dcat';

  // ui components
  import { Spinner } from "flowbite-svelte";
  import CatalogDetailView from '$lib/components/DataCatalog/views/CatalogDetailView.svelte'

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
</script>

<div xmlns:dcat="http://www.w3.org/ns/dcat#" xmlns:dcterms="http://purl.org/dc/terms/">
{#await catalogPromise}
<div class="text-center size-14">
  <Spinner size=8 />
</div>
{:then catalog: Catalog}
  <CatalogDetailView catalog={catalog} />
{:catch error}
  <!-- promise was rejected -->
  <p>Something went wrong: {error.message}</p>
{/await}
</div>

<style>
</style>
