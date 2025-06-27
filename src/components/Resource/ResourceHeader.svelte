<script lang="ts">
  import "$lib/components/components.css";
  import { Breadcrumb, BreadcrumbItem, Span } from "flowbite-svelte";
  let { resource } : { resource: any} = $props();

  const prefixes = {
    owl: "http://www.w3.org/2002/07/owl#",
    rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
    dcat: "http://www.w3.org/ns/dcat#",
    foaf: "http://xmlns.com/foaf/0.1/",
    rdfs: "http://www.w3.org/2000/01/rdf-schema#",
    ldp: "http://www.w3.org/ns/ldp#",
    dcterms: "http://purl.org/dc/terms/"
  };

  function toCurie(uri: string, prefixMap: Record<string, string>): string {
    for (const [prefix, namespace] of Object.entries(prefixMap)) {
      if (uri.startsWith(namespace)) {
        return `${prefix}:${uri.slice(namespace.length)}`;
      }
    }
    return uri; // fallback to full URI if no match
  }

  console.log("resource: ", resource)
</script>

<div class="pb-4">
  <hgroup>
    {#if resource.title }
    <h2 property="dcterms:title" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">{resource.title}</h2>
    {:else if resource.label}
    <h2 property="rdfs:label" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">{resource.label}</h2>
    {:else}
    <h2 property="dcterms:title" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">Untitled Resource</h2>
    {/if}
    <p class="text-sm text-gray-600">{resource.uri}</p>
    <div>
      {#if resource.type}
        {#each resource.type as type}
          <Span class="mr-1 px-2 py-1 text-xs bg-gray-200 rounded-lg">{toCurie(type, prefixes)}</Span>
        {/each}
      {/if}
    </div>
  </hgroup>
</div>

<style>
</style>
