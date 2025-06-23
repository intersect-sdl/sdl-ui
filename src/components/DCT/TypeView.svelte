<script lang="ts">
  import { Label, Input } from "flowbite-svelte";

  let { type = $bindable() } = $props();
</script>

<div>
  <Label for="dcterms:type">Type</Label>
  <Input property="dcterms:type" id="dcterms:type" type="text" bind:value={type} class="border" />
</div>

<style></style>
