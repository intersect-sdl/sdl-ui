<!-- @deprecated Use <PropertyDisplay key="..."> from $lib/views/resource instead. -->
<script lang="ts">
  let property = "dcterms:description"
  let {description = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex items-center pb-2">
    <label for={property} class="grow text-sm font-medium text-foreground">Description</label>
    <span class="flex-none px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">{property}</span>
  </div>
  <textarea
    name={property}
    id={property}
    rows={3}
    placeholder="Description"
    bind:value={description}
    class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none resize-y"
  ></textarea>
</div>

<style></style>
