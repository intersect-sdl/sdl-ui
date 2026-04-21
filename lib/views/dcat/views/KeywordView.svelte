<!-- @deprecated Use <PropertyDisplay key="..."> from $lib/views/resource instead. -->
<script lang="ts">

  let { keyword = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <label for="dcat:keyword" class="grow text-sm font-medium text-foreground">Keywords</label>
    <span class="flex-none px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">dcat:keyword</span>
  </div>
  <input name="dcat:keyword" id="dcat:keyword" type="text" bind:value={keyword} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
</div>

<style></style>
