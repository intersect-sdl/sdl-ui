<script lang="ts">
  import "$lib/components.css";
  import { DataService } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { dataService }: { dataService: DataService } = $props();
</script>

<article typeof="dcat:DataService" about={dataService.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="service-overview-heading" class="text-xl font-semibold">Service</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="service-overview-heading">
        <PropertyDisplay key="description" value={dataService.description} />
        <PropertyDisplay key="endpointURL" value={dataService.endpointURL} />
        <PropertyDisplay key="endpointDescription" value={dataService.endpointDescription} />
        <PropertyDisplay key="servesDataset" value={dataService.servesDataset} />
        <PropertyDisplay key="publisher" value={dataService.publisher} />
        <PropertyDisplay key="contactPoint" value={dataService.contactPoint} />
        <PropertyDisplay key="landingPage" value={dataService.landingPage} />
        <PropertyDisplay key="identifier" value={dataService.identifier} />
        <PropertyDisplay key="theme" value={dataService.theme} />
        <PropertyDisplay key="keyword" value={dataService.keyword} />
        <PropertyDisplay key="language" value={dataService.language} />
        <PropertyDisplay key="issued" value={dataService.issued} />
        <PropertyDisplay key="modified" value={dataService.modified} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="rights" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="service-rights-heading" class="text-xl font-semibold">Rights &amp; provenance</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="service-rights-heading">
        <PropertyDisplay key="accessRights" value={dataService.accessRights} />
        <PropertyDisplay key="license" value={dataService.license} />
        <PropertyDisplay key="rights" value={dataService.rights} />
        <PropertyDisplay key="conformsTo" value={dataService.conformsTo} />
        <PropertyDisplay key="qualifiedAttribution" value={dataService.qualifiedAttribution} />
      </PropertyList>
      <RareProperties title="More relationships">
        <PropertyDisplay key="relation" value={dataService.relation} hideEmpty />
        <PropertyDisplay key="qualifiedRelation" value={dataService.qualifiedRelation} hideEmpty />
        <PropertyDisplay key="hasPart" value={dataService.hasPart} hideEmpty />
        <PropertyDisplay key="isReferencedBy" value={dataService.isReferencedBy} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
