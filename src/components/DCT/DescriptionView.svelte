<script lang="ts">
  //import { onMount } from "svelte";
  //import { writable } from "svelte/store";
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let {description = $bindable(), property = $bindable() } = $props();
</script>

<Label>Description
<Textarea property={property} rows={3} placeholder="Description" bind:value={description} class="border col-span-3 textarea"></Textarea>
</Label>
<style></style>