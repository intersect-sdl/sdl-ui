<script lang="ts">
    import { Catalog } from "@sdl/rdf/vocab/dcat";
    let { catalogs = $bindable() }: { catalogs: Catalog[] } = $props();
    console.log("Catalogs: ", catalogs)
</script>



{#if catalogs && catalogs.length > 0}
<div class="border p-4 mt-2">
    <h3 class="text-xl font-bold text-gray-900 dark:text-white">Catalogs</h3>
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
  