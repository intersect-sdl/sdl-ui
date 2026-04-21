<script lang="ts">
  import "$lib/components.css";
  import type { SOSASensor } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { sensor }: { sensor: SOSASensor } = $props();

  // SOSASensor exposes observes/madeObservation via getters, not
  // defineRDFProperty, so we project them into plain arrays of URIs
  // that PropertyDisplay can render as links.
  const observes = $derived(sensor.getObservables());
  const madeObservation = $derived(sensor.getObservations());
</script>

<article typeof="sosa:Sensor" about={sensor.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="sensor-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="sensor-overview-heading">
        <PropertyDisplay key="observes" value={observes} />
        <PropertyDisplay key="madeObservation" value={madeObservation} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="label" value={(sensor as unknown as { label?: unknown }).label} hideEmpty />
        <PropertyDisplay key="comment" value={(sensor as unknown as { comment?: unknown }).comment} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
