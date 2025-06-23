<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { language = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcterms:language">Language</Label>
    <Input property="dcterms:language" id="dcterms:language" type="text" bind:value={language} class="border" />
  </div>
  
  <style></style>
  