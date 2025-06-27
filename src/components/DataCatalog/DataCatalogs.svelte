<script lang="ts">
  import "$lib/components/components.css";
  import { Catalog } from "@sdl/rdf/vocab/dcat";

  // ui components
  import ResourceHeader from "$lib/components/Resource/ResourceHeader.svelte";
  import { Spinner } from "flowbite-svelte";
  import CatalogSidebar from './CatalogSidebar.svelte';
  import CatalogDetailView from "$lib/components/DataCatalog/views/CatalogDetailView.svelte";

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
</script>

<div xmlns:dcat="http://www.w3.org/ns/dcat#" xmlns:dcterms="http://purl.org/dc/terms/">
  {#await catalogPromise}
    <div class="text-center size-14">
      <Spinner size="8" />
    </div>
  {:then catalog: Catalog}
    <article typeof="dcat:Catalog" about={catalog.uri}>
      <ResourceHeader resource={catalog} />
      <CatalogSidebar catalog={catalog} />
      <div class="px-4 md:ml-64">
        <div class="rounded-lg border-2 border-dashed border-gray-200 p-4 dark:border-gray-700">
          <CatalogDetailView {catalog} />
        </div>
      </div>
    </article>
  {:catch error}
    <!-- promise was rejected -->
    <p>Something went wrong: {error.message}</p>
  {/await}
</div>

<style>
</style>
