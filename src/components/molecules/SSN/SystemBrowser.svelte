<script lang="ts">
  import "$lib/components/components.css";
  import { Heading, List, Li } from "flowbite-svelte";
  import { Catalog } from "@sdl/rdf/vocab/dcat";

  import ResourceHeader from "$lib/components/molecules/Resource/ResourceHeader.svelte";
  import CatalogDetailView from "$lib/components/organisms/DataCatalog/views/CatalogDetailView.svelte";
  import CatalogSidebar from '$lib/components/organisms/DataCatalog//CatalogSidebar.svelte';
  
  //let catalogPromise: Promise<Catalog> = fetchCatalog()
  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
</script>

<div xmlns:dcat="http://www.w3.org/ns/dcat#" xmlns:dcterms="http://purl.org/dc/terms/">
  {#await catalogPromise}
    <div class="text-center size-14">Loading</div>
  {:then catalog: Catalog}
    <article typeof="dcat:Catalog" about={catalog.uri} class="p-4">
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
