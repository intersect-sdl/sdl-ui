<!-- @deprecated Use <PropertyDisplay key="..."> from $lib/views/resource instead. -->
<script lang="ts">

  let property = "adms:versionNotes";
  let { versionNotes = $bindable() } = $props();
</script>

<div class="pb-2">
  <div class="flex pb-2">
    <label class="grow text-sm font-medium text-foreground" for={property}>Version Notes</label>
    <span class="flex-none px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded">{property}</span>
  </div>
  <input {property} id={property} type="text" bind:value={versionNotes } class="border" />
</div>

<style></style>
