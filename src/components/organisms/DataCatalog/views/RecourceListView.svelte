<script lang="ts">
  import { Resource } from "@sdl/rdf/vocab/dcat";
  import { Span } from 'flowbite-svelte';

  let { resources = $bindable() }: { resources: Resource[] } = $props();
</script>

{#if resources && resources.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Resources</h3>
    <Span class="flex-none self-center px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:resource</Span>
  </div>
  <ul>
    {#each resources as resource}
      <li>
        <a href={resource.getLink()}><span property="dct:title">{resource.title}</span></a>
      </li>
    {/each}
  </ul>
</div>
{/if}

<style></style>
