<script lang="ts">
  import { Label, Input } from "flowbite-svelte";

  let { homepage = $bindable(), property = $bindable() } = $props();
</script>

<div>
  <Label for="foaf:homepage">Homepage</Label>
  <Input property="foaf:homepage" id="foaf:homepage" type="text" bind:value={homepage} class="border" />
</div>

<style></style>
