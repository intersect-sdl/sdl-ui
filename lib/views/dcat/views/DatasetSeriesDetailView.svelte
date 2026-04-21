<script lang="ts">
  import "$lib/components.css";
  import { Dataset } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  // DatasetSeries is structurally a Dataset for our purposes.
  let { datasetSeries }: { datasetSeries: Dataset } = $props();
</script>

<article typeof="dcat:DatasetSeries" about={datasetSeries.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="series-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="series-overview-heading">
        <PropertyDisplay key="description" value={datasetSeries.description} />
        <PropertyDisplay key="keyword" value={datasetSeries.keyword} />
        <PropertyDisplay key="publisher" value={datasetSeries.publisher} />
        <PropertyDisplay key="contactPoint" value={datasetSeries.contactPoint} />
        <PropertyDisplay key="landingPage" value={datasetSeries.landingPage} />
        <PropertyDisplay key="identifier" value={datasetSeries.identifier} />
        <PropertyDisplay key="theme" value={datasetSeries.theme} />
        <PropertyDisplay key="dcttype" value={datasetSeries.dcttype} />
        <PropertyDisplay key="language" value={datasetSeries.language} />
        <PropertyDisplay key="issued" value={datasetSeries.issued} />
        <PropertyDisplay key="modified" value={datasetSeries.modified} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="rights" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="series-rights-heading" class="text-xl font-semibold">Rights &amp; provenance</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="series-rights-heading">
        <PropertyDisplay key="license" value={datasetSeries.license} />
        <PropertyDisplay key="rights" value={datasetSeries.rights} />
        <PropertyDisplay key="accessRights" value={datasetSeries.accessRights} />
        <PropertyDisplay key="qualifiedAttribution" value={datasetSeries.qualifiedAttribution} />
      </PropertyList>
      <RareProperties title="More relationships">
        <PropertyDisplay key="relation" value={datasetSeries.relation} hideEmpty />
        <PropertyDisplay key="qualifiedRelation" value={datasetSeries.qualifiedRelation} hideEmpty />
        <PropertyDisplay key="hasPart" value={datasetSeries.hasPart} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
