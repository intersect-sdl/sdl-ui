<script lang="ts">
  import { Resource } from "@sdl/rdf/vocab/dcat";
  let { resources = $bindable() }: { resources: Resource[] } = $props();
</script>

{#if resources && resources.length > 0}
<div class="border p-4 mt-2">
  <h3 class="text-xl font-bold text-gray-900 dark:text-white">Resources</h3>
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
