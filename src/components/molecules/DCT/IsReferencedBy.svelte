<script lang="ts">
    import { Label, Input, Span } from "flowbite-svelte";
  
    let property = 'dcterms:isReferencedBy';
    let { isReferencedBy = $bindable() } = $props();
  </script>
  
  <div class="pb-2">
    <div class="flex pb-2">
      <Label class="grow" for={property}>Release Date</Label>
      <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">{property}</Span>
    </div>
    <Input property={property} id={property} type="text" bind:value={isReferencedBy} class="border" />
  </div>
  
  <style></style>
  