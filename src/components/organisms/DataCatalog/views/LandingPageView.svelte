<script lang="ts">
    import '$lib/components/components.css'
    import { Button, Label, Input, Span } from "flowbite-svelte";
  
    let { landingPage = $bindable() } = $props();
  </script>
  
  <div class="pb-2">
    <div class="flex pb-2">
      <Label class="grow" for="dcat:landingPage">Landing Page</Label>
      <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:landingPage</Span>
    </div>
    <Input property="dcat:landingPage" id="dcat:landingPage" type="text" bind:value={landingPage} class="border" />
  </div>
  
  <style></style>
  