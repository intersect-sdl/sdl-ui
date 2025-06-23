<script lang="ts">
  import { Catalog } from "@sdl/rdf/vocab/dcat";

  import { Span } from "flowbite-svelte";
  let { catalogs = $bindable() }: { catalogs: Catalog[] } = $props();
  console.log("Catalogs: ", catalogs);
</script>

{#if catalogs && catalogs.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Catalogs</h3>
    <Span class="flex-none self-center px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:catalog</Span>
  </div>
  <ul>
    {#each catalogs as c: Catalog, i}
      <li>
        <a href={c.getLink()}><span property="dct:title">{c.title}</span></a>
      </li>
    {/each}
  </ul>
</div>
{/if}

<style></style>
