<script lang="ts">
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let { relation = $bindable() } = $props();
</script>

<div>
  <Label for="dcterms:relation">Relation</Label>
  <Input property="dcterms:relation" id="dcterms:relation" relation="text" bind:value={relation} class="border" />
</div>

<style></style>
