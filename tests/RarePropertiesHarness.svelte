<script lang="ts">
  import PropertyDisplay from "$lib/views/resource/PropertyDisplay.svelte";
  import RareProperties from "$lib/views/resource/RareProperties.svelte";
  import RdfModeProvider from "$lib/views/resource/RdfModeProvider.svelte";

  type Item = {
    label?: string;
    value: unknown;
    hideEmpty?: boolean;
  };

  let { items }: { items: Item[] } = $props();
</script>

<RdfModeProvider initial="off" showToggle={false}>
  <RareProperties>
    {#each items as item, i (i)}
      <PropertyDisplay
        label={item.label}
        value={item.value}
        hideEmpty={item.hideEmpty}
      />
    {/each}
  </RareProperties>
</RdfModeProvider>
