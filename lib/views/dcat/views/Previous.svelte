<!-- @deprecated Use <PropertyDisplay key="..."> from $lib/views/resource instead. -->
<script lang="ts">
    let property = "dcat:prev";
    let { prev = $bindable() } = $props();
  </script>
  
  <div class="pb-2">
    <div class="flex items-center pb-2">
      <label class="grow text-sm font-medium text-foreground" for={property}>Previous</label>
      <span class="flex-none px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">{property}</span>
    </div>
    <input
      id={property}
      name={property}
      type="text"
      bind:value={prev}
      class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none"
    />
  </div>
  
  <style></style>
  
