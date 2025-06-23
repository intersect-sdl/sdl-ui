<script lang="ts">
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let { identifier = $bindable() } = $props();
</script>

<div>
  <Label>Identifier</Label>
  <Input property="dcterms:identifier" id="dcterms:identifier" type="text" bind:value={identifier} class="border" />
</div>

<style></style>
