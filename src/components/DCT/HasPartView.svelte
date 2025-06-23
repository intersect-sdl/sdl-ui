<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { hasPart = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcterms:hasPart">has Part</Label>
    <Input property="dcterms:hasPart" id="dcterms:hasPart" type="text" bind:value={hasPart} class="border" />
  </div>
  
  <style></style>
  