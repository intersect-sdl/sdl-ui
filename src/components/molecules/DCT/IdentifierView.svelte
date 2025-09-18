<script lang="ts">
  import '$lib/components/components.css'
  import { Label, Input, Span } from "flowbite-svelte";

  let property = 'dcterms:identifier';
  let { identifier = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <Label class="grow" for={property}>Identifier</Label>
    <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">{property}</Span>
  </div>
  <Input property={property} id={property} type="text" bind:value={identifier} class="border" />
</div>

<style></style>
