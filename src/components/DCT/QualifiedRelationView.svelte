<script lang="ts">
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let { qualifiedRelation = $bindable() } = $props();
</script>

<div>
  <Label for="dcterms:qualifiedRelation">Qualified Relation</Label>
  <Input property="dcterms:qualifiedRelation" id="dcterms:qualifiedRelation" relation="text" bind:value={qualifiedRelation} class="border" />
</div>

<style></style>
