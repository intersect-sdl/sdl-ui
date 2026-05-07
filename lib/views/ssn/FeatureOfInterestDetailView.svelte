<script lang="ts">
  /**
   * `FeatureOfInterestDetailView` — read-only detail for a
   * `sosa:FeatureOfInterest`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SOSAFeatureOfInterest` (label, comment, hasSample, hasProperty).
   * Available since `@sdl/rdf` 0.1.3.
   */
  import "$lib/components.css";
  import type { SOSAFeatureOfInterest } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { feature }: { feature: SOSAFeatureOfInterest } = $props();

  type FeatureFields = {
    label: unknown[];
    comment: unknown[];
    hasSample: string[];
    hasProperty: string[];
  };
  const f = $derived(feature as unknown as FeatureFields);
</script>

<article typeof="sosa:FeatureOfInterest" about={feature.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="feature-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="feature-overview-heading">
        <PropertyDisplay key="label" value={f.label} hideEmpty />
        <PropertyDisplay key="comment" value={f.comment} hideEmpty />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="properties" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="feature-properties-heading" class="text-xl font-semibold">Properties &amp; samples</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="feature-properties-heading">
        <PropertyDisplay key="hasProperty" value={f.hasProperty} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="hasSample" value={f.hasSample} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
