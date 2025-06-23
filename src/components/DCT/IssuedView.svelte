<script lang="ts">
  import { Button, Label, Input, Textarea } from "flowbite-svelte";

  let { issued = $bindable() } = $props();
</script>

<div>
  <Label>Release Date</Label>
  <Input property="dcterms:issued" id="dcterms:issued" type="text" bind:value={issued} class="border" />
</div>

<style></style>
