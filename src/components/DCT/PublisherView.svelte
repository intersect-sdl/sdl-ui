<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { publisher = $bindable() } = $props();
  </script>
  
  <div>
    <Label>Publisher</Label>
    <Input property="dcterms:publisher" id="dcterms:publisher" type="text" bind:value={publisher} class="border" />
  </div>
  
  <style></style>
  