<script lang="ts">
  import "$lib/components.css";
  import { Distribution } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { distribution }: { distribution: Distribution } = $props();
</script>

<article typeof="dcat:Distribution" about={distribution.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="distribution-overview-heading" class="text-xl font-semibold">Distribution</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="distribution-overview-heading">
        <PropertyDisplay key="description" value={distribution.description} />
        <PropertyDisplay key="identifier" value={distribution.identifier} />
        <PropertyDisplay key="issued" value={distribution.issued} />
        <PropertyDisplay key="modified" value={distribution.modified} />
        <PropertyDisplay key="license" value={distribution.license} />
        <PropertyDisplay key="rights" value={distribution.rights} />
        <PropertyDisplay key="accessRights" value={distribution.accessRights} />
        <PropertyDisplay key="conformsTo" value={distribution.conformsTo} />
      </PropertyList>
      <RareProperties title="More metadata">
        <PropertyDisplay key="language" value={distribution.language} hideEmpty />
        <PropertyDisplay key="hasPolicy" value={distribution.hasPolicy} hideEmpty />
        <PropertyDisplay key="qualifiedAttribution" value={distribution.qualifiedAttribution} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
