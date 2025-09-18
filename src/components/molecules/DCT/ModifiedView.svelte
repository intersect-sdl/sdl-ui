<script lang="ts">
  import { Label, Input, Span } from "flowbite-svelte";

  let property = 'dcterms:modified';
  let { modified = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <Label class="grow" for={property}>Last Update</Label>
    <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">{property}</Span>
  </div>
  <Input property={property} id={property} type="text" bind:value={modified} class="border" />
</div>

<style></style>
