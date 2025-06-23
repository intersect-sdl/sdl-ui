<script lang="ts">
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let { qualifiedAttribution = $bindable() } = $props();
</script>

<div>
  <Label for="prov:qualifiedAttribution">Qualified Attribution</Label>
  <Input property="prov:qualifiedAttribution" id="prov:qualifiedAttribution" relation="text" bind:value={qualifiedAttribution} class="border" />
</div>

<style></style>
