<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { theme = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcat:theme">Theme / Category</Label>
    <Input property="dcat:theme" id="dcat:theme" type="text" bind:value={theme} class="border" />
  </div>
  
  <style></style>
  