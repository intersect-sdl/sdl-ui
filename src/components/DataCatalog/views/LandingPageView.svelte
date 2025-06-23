<script lang="ts">
    import { Button, Label, Input, Textarea } from "flowbite-svelte";
  
    let { landingPage = $bindable() } = $props();
  </script>
  
  <div>
    <Label for="dcat:landingPage">Landing Page</Label>
    <Input property="dcat:landingPage" id="dcat:keyword" relation="text" bind:value={landingPage} class="border" />
  </div>
  
  <style></style>
  