<script lang="ts">
  //import { onMount } from "svelte";
  //import { writable } from "svelte/store";
  import { Button, Label, Span, Textarea } from "flowbite-svelte";

  let property = "dcterms:description"
  let {description = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <Label for={property} class="grow">Description</Label>
    <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">{property}</Span>
  </div>
  <Textarea property={property} id={property} rows={3} placeholder="Description" bind:value={description} class="border col-span-3 textarea"></Textarea>
</div>

<style></style>