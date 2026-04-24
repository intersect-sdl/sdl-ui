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

  // SOSASensor exposes `observes` / `madeObservation` / `label` /
  // `comment` as declarative `defineRDFProperty` accessors (returning
  // string[]), so `PropertyDisplay` can read them directly.
  type SensorFields = {
    observes: string[];
    madeObservation: string[];
    label: string[];
    comment: string[];
  };
  const s = $derived(sensor as unknown as SensorFields);
</script>

<article typeof="sosa:Sensor" about={sensor.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="sensor-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="sensor-overview-heading">
        <PropertyDisplay key="observes" value={s.observes} />
        <PropertyDisplay key="madeObservation" value={s.madeObservation} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="label" value={s.label} hideEmpty />
        <PropertyDisplay key="comment" value={s.comment} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
