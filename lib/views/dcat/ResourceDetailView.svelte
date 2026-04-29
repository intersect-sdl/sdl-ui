<script lang="ts">
  import "$lib/components.css";
  import { Resource } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { resource }: { resource: Resource } = $props();
</script>

<article typeof="dcat:Resource" about={resource.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="resource-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="resource-overview-heading">
        <PropertyDisplay key="description" value={resource.description} />
        <PropertyDisplay key="keyword" value={resource.keyword} />
        <PropertyDisplay key="publisher" value={resource.publisher} />
        <PropertyDisplay key="contactPoint" value={resource.contactPoint} />
        <PropertyDisplay key="creator" value={resource.creator} />
        <PropertyDisplay key="landingPage" value={resource.landingPage} />
        <PropertyDisplay key="identifier" value={resource.identifier} />
        <PropertyDisplay key="theme" value={resource.theme} />
        <PropertyDisplay key="dcttype" value={resource.dcttype} />
        <PropertyDisplay key="language" value={resource.language} />
        <PropertyDisplay key="issued" value={resource.issued} />
        <PropertyDisplay key="modified" value={resource.modified} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="rights" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="resource-rights-heading" class="text-xl font-semibold">Rights &amp; provenance</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="resource-rights-heading">
        <PropertyDisplay key="accessRights" value={resource.accessRights} />
        <PropertyDisplay key="license" value={resource.license} />
        <PropertyDisplay key="rights" value={resource.rights} />
        <PropertyDisplay key="conformsTo" value={resource.conformsTo} />
        <PropertyDisplay key="qualifiedAttribution" value={resource.qualifiedAttribution} />
      </PropertyList>
      <RareProperties title="More relationships">
        <PropertyDisplay key="relation" value={resource.relation} hideEmpty />
        <PropertyDisplay key="qualifiedRelation" value={resource.qualifiedRelation} hideEmpty />
        <PropertyDisplay key="hasPart" value={resource.hasPart} hideEmpty />
        <PropertyDisplay key="isReferencedBy" value={resource.isReferencedBy} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>

  <Card.Root id="versioning" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="resource-versioning-heading" class="text-xl font-semibold">Versioning</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="resource-versioning-heading">
        <PropertyDisplay key="version" value={resource.version} />
        <PropertyDisplay key="hasCurrentVersion" value={resource.hasCurrentVersion} />
      </PropertyList>
      <RareProperties title="More versioning details">
        <PropertyDisplay key="hasVersion" value={resource.hasVersion} hideEmpty />
        <PropertyDisplay key="isVersionOf" value={resource.isVersionOf} hideEmpty />
        <PropertyDisplay key="previousVersion" value={resource.previousVersion} hideEmpty />
        <PropertyDisplay key="replaces" value={resource.replaces} hideEmpty />
        <PropertyDisplay key="versionNotes" value={resource.versionNotes} hideEmpty />
        <PropertyDisplay key="status" value={resource.status} hideEmpty />
        <PropertyDisplay key="first" value={resource.first} hideEmpty />
        <PropertyDisplay key="last" value={resource.last} hideEmpty />
        <PropertyDisplay key="prev" value={resource.prev} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
