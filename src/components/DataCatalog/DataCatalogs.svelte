<script lang="ts">
  import { Catalog } from '@sdl/rdf/vocab/dcat';

  // ui components
  import { Spinner } from "flowbite-svelte";
  import CatalogDetailView from '$lib/components/DataCatalog/views/CatalogDetailView.svelte'

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
  console.log(catalogPromise)
</script>

{#await catalogPromise}
  <Spinner />
{:then catalog: Catalog}
  <CatalogDetailView catalog={catalog} />
{:catch error}
  <!-- promise was rejected -->
  <p>Something went wrong: {error.message}</p>
{/await}
<div></div>

<style>
</style>
