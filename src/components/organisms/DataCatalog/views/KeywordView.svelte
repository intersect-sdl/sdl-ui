<script lang="ts">
  import { Label, Input, Span } from "flowbite-svelte";

  let { keyword = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <Label for="dcat:keyword" class="grow">Keywords</Label>
    <Span class="flex-none px-1 py-1 text-xs bg-gray-200 rounded-lg">dcat:keyword</Span>
  </div>
  <Input property="dcat:keyword" id="dcat:keyword" type="text" bind:value={keyword} class="border" />
</div>

<style></style>
