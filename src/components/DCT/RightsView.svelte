<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { rights = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcterms:rights">Rights</Label>
    <Input property="dcterms:rights" id="dcterms:rights" relation="text" bind:value={rights} class="border" />
  </div>
  
  <style></style>
  