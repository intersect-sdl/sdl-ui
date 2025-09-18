<script lang="ts">
  import { Label, Input, Span } from "flowbite-svelte";

  let property = 'dcterms:qualifiedRelation';
  let { qualifiedRelation = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <Label class="grow" for={property}>Qualified Relation</Label>
    <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">{property}</Span>
  </div>
  <Input {property} id={property} type="text" bind:value={qualifiedRelation} class="border" />
</div>

<style></style>
