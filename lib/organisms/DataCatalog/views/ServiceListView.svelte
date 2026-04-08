<script lang="ts">
  import { DataService } from "@sdl/rdf/vocab/dcat";

  let { service = $bindable() }: { service: DataService[] } = $props();
</script>

{#if service && service.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Services</h3>
    <span class="flex-none self-center px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">dcat:service</span>
  </div>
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
