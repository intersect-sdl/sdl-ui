<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { license = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcterms:license">License</Label>
    <Input property="dcterms:license" id="dcterms:license" type="text" bind:value={license} class="border" />
  </div>
  
  <style></style>
  