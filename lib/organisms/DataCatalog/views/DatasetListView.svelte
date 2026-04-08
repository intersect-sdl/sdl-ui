<script lang="ts">
  import { Dataset } from "@sdl/rdf/vocab/dcat";

  let { datasets = $bindable() }: { datasets: Dataset[] } = $props();
</script>

{#if datasets && datasets.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Datasets</h3>
    <span class="flex-none self-center px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">dcat:dataset</span>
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
