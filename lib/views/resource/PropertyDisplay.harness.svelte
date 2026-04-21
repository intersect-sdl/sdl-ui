<script lang="ts">
  import * as Card from "$lib/components/ui/card";

  import PropertyDisplay from "./PropertyDisplay.svelte";
  import PropertyList from "./PropertyList.svelte";
  import RareProperties from "./RareProperties.svelte";
  import RdfModeProvider from "./RdfModeProvider.svelte";
  import type { RdfMode } from "./rdfMode";

  type Props = {
    mode?: RdfMode;
    showRare?: boolean;
  };

  let { mode = "hover", showRare = false }: Props = $props();
</script>

<RdfModeProvider initial={mode}>
  <Card.Root class="max-w-2xl">
    <Card.Header>
      <h2 class="text-base font-semibold">Example Catalog</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList>
        <PropertyDisplay key="description" value="An example DCAT catalog used for Storybook demos." />
        <PropertyDisplay
          key="keyword"
          value={["example", "storybook", "dcat"]}
        />
        <PropertyDisplay
          key="landingPage"
          value="https://example.org/catalogs/demo"
        />
        <PropertyDisplay key="publisher" value="ORNL INTERSECT" />
        <PropertyDisplay key="issued" value="2026-04-21T12:00:00Z" />
        <PropertyDisplay key="license" value="https://spdx.org/licenses/Apache-2.0" />
        {#if showRare}
          <PropertyDisplay key="modified" value="2026-04-21T12:30:00Z" />
        {/if}
      </PropertyList>

      {#if showRare}
        <div class="mt-6">
          <RareProperties title="More details">
            <PropertyDisplay key="version" value="1.0.0" hideEmpty />
            <PropertyDisplay key="versionNotes" value={null} hideEmpty />
            <PropertyDisplay key="status" value="Stable" hideEmpty />
            <PropertyDisplay key="hasVersion" value={[]} hideEmpty />
            <PropertyDisplay key="replaces" value={null} hideEmpty />
          </RareProperties>
        </div>
      {/if}
    </Card.Content>
  </Card.Root>
</RdfModeProvider>
