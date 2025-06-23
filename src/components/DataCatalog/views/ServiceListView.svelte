<script lang="ts">
  import { DataService } from "@sdl/rdf/vocab/dcat";
  let { service = $bindable() }: { service: DataService[] } = $props();
</script>

{#if service && service.length > 0}
<div class="border p-4 mt-2">
  <h3 class="text-xl font-bold text-gray-900 dark:text-white">Services</h3>
  <ul>
    {#each service as _service}
      <li>
        <a href={_service.getLink()}><span property="dct:title">{_service.title}</span></a>
      </li>
    {/each}
  </ul>
</div>
{/if}

<style></style>
