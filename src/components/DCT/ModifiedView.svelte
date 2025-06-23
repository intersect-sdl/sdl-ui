<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { modified = $bindable() } = $props();
  </script>
  
  <div>
    <Label>Last Update</Label>
    <Input property="dcterms:modified" id="dcterms:modified" type="text" bind:value={modified} class="border" />
  </div>
  
  <style></style>
  