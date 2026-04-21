<script lang="ts">
  import "$lib/components.css";
  import type { SOSAObservation } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { observation }: { observation: SOSAObservation } = $props();
</script>

<article typeof="sosa:Observation" about={observation.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="observation-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="observation-overview-heading">
        <PropertyDisplay key="label" value={observation.label} />
        <PropertyDisplay key="comment" value={observation.comment} />
        <PropertyDisplay key="madeBySensor" value={observation.madeBySensor} />
        <PropertyDisplay key="hasFeatureOfInterest" value={observation.hasFeatureOfInterest} />
        <PropertyDisplay key="observedProperty" value={observation.observedProperty} />
        <PropertyDisplay key="usedProcedure" value={observation.usedProcedure} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="result" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="observation-result-heading" class="text-xl font-semibold">Result</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="observation-result-heading">
        <PropertyDisplay key="hasResult" value={observation.hasResult} />
        <PropertyDisplay key="hasSimpleResult" value={observation.hasSimpleResult} />
        <PropertyDisplay key="resultTime" value={observation.resultTime} />
        <PropertyDisplay key="phenomenonTime" value={observation.phenomenonTime} />
      </PropertyList>
      <RareProperties title="Provenance">
        <PropertyDisplay key="wasOriginatedBy" value={observation.wasOriginatedBy} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
