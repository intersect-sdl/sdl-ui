<script lang="ts">
  import "$lib/components/components.css";
  import Span from "flowbite-svelte/Span.svelte";
  export let resource: any;

  const prefixes = {
    owl: "http://www.w3.org/2002/07/owl#",
    rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
    dcat: "http://www.w3.org/ns/dcat#",
    foaf: "http://xmlns.com/foaf/0.1/",
    rdfs: "http://www.w3.org/2000/01/rdf-schema#",
    ldp: "http://www.w3.org/ns/ldp#",
  };

  function toCurie(uri: string, prefixMap: Record<string, string>): string {
    for (const [prefix, namespace] of Object.entries(prefixMap)) {
      if (uri.startsWith(namespace)) {
        return `${prefix}:${uri.slice(namespace.length)}`;
      }
    }
    return uri; // fallback to full URI if no match
  }
</script>

<div class="pb-4 border-b">
  <hgroup>
    {#if resource.title }
    <h2 property="dct:title" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">{resource.title}</h2>
    {:else if resource.label}
    <h2 property="rdfs:label" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">{resource.label}</h2>
    {:else}
    <h2 property="dct:title" class="mt-4 mb-2 text-2xl font-bold text-gray-900 dark:text-white">Untitled Resource</h2>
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
