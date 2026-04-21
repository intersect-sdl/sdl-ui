<script lang="ts">
  import PropertyDisplay from "$lib/views/resource/PropertyDisplay.svelte";
  import PropertyList from "$lib/views/resource/PropertyList.svelte";
  import RdfModeProvider from "$lib/views/resource/RdfModeProvider.svelte";

  type Item = {
    key?: string;
    label?: string;
    predicate?: string;
    value: unknown;
    as?: "text" | "link" | "date" | "uri" | "lang" | "html";
    multivalued?: boolean;
    hideEmpty?: boolean;
  };

  type Props = {
    mode?: "hover" | "always" | "off";
    items: Item[];
  };

  let { mode = "hover", items }: Props = $props();
</script>

<RdfModeProvider initial={mode} showToggle={false}>
  <PropertyList>
    {#each items as item, i (i)}
      <PropertyDisplay
        key={item.key}
        label={item.label}
        predicate={item.predicate}
        value={item.value}
        as={item.as}
        multivalued={item.multivalued}
        hideEmpty={item.hideEmpty}
      />
    {/each}
  </PropertyList>
</RdfModeProvider>
