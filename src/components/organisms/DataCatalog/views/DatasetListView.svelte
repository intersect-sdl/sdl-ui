<script lang="ts">
  import { Dataset } from "@sdl/rdf/vocab/dcat";
  import { Span } from 'flowbite-svelte';

  let { datasets = $bindable() }: { datasets: Dataset[] } = $props();
</script>

{#if datasets && datasets.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Datasets</h3>
    <Span class="flex-none self-center px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:dataset</Span>
  </div>
  <ul>
    {#each datasets as dataset}
      <li>
        <a href={dataset.getLink()}><span property="dct:title">{dataset.title}</span></a>
      </li>
    {/each}
  </ul>
</div>
{/if}

<style>
</style>
