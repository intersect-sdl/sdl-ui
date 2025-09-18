<script lang="ts">
  import { DataService } from "@sdl/rdf/vocab/dcat";
  import { Span } from 'flowbite-svelte';

  let { service = $bindable() }: { service: DataService[] } = $props();
</script>

{#if service && service.length > 0}
<div class="border p-4 mb-2">
  <div class="flex pb-2">
    <h3 class="grow text-xl font-bold text-gray-900 dark:text-white">Services</h3>
    <Span class="flex-none self-center px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:service</Span>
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
