<script lang="ts">
  import { Dataset } from "@sdl/rdf/vocab/dcat";
  let { datasets = $bindable() }: { datasets: Dataset[] } = $props();
</script>

{#if datasets && datasets.length > 0}
  <div class="border p-4 mt-2">
    <h3 class="text-xl font-bold text-gray-900 dark:text-white">Datasets</h3>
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
