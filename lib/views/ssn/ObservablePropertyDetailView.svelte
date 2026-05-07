<script lang="ts">
  /**
   * `ObservablePropertyDetailView` — read-only detail for a
   * `sosa:ObservableProperty`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SOSAObservableProperty` (label, comment, isObservedBy,
   * isPropertyOf). Available since `@sdl/rdf` 0.1.3.
   */
  import "$lib/components.css";
  import type { SOSAObservableProperty } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { property }: { property: SOSAObservableProperty } = $props();

  type PropertyFields = {
    label: unknown[];
    comment: unknown[];
    isObservedBy: string[];
    isPropertyOf: string[];
  };
  const o = $derived(property as unknown as PropertyFields);
</script>

<article typeof="sosa:ObservableProperty" about={property.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="property-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="property-overview-heading">
        <PropertyDisplay key="label" value={o.label} hideEmpty />
        <PropertyDisplay key="comment" value={o.comment} hideEmpty />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="usage" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="property-usage-heading" class="text-xl font-semibold">Usage</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="property-usage-heading">
        <PropertyDisplay key="isObservedBy" value={o.isObservedBy} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="isPropertyOf" value={o.isPropertyOf} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
