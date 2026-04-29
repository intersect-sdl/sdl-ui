<script lang="ts">
  import "$lib/components.css";
  import { Dataset } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";
  import { List, ListItem } from "$lib/components/ui/list";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { dataset }: { dataset: Dataset } = $props();
</script>

<article typeof="dcat:Dataset" about={dataset.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="dataset-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="dataset-overview-heading">
        <PropertyDisplay key="description" value={dataset.description} />
        <PropertyDisplay key="keyword" value={dataset.keyword} />
        <PropertyDisplay key="publisher" value={dataset.publisher} />
        <PropertyDisplay key="contactPoint" value={dataset.contactPoint} />
        <PropertyDisplay key="creator" value={dataset.creator} />
        <PropertyDisplay key="landingPage" value={dataset.landingPage} />
        <PropertyDisplay key="identifier" value={dataset.identifier} />
        <PropertyDisplay key="theme" value={dataset.theme} />
        <PropertyDisplay key="dcttype" value={dataset.dcttype} />
        <PropertyDisplay key="language" value={dataset.language} />
        <PropertyDisplay key="issued" value={dataset.issued} />
        <PropertyDisplay key="modified" value={dataset.modified} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  {#if dataset.distribution?.length}
    <Card.Root id="distributions" tabindex="-1" class="scroll-mt-24 focus:outline-none">
      <Card.Header>
        <h2 class="text-xl font-semibold">Distributions</h2>
      </Card.Header>
      <Card.Content>
        <List vocabTerm="dcat:distribution" layout="stack" empty="No distributions.">
          {#each dataset.distribution as item (item.uri ?? item.identifier ?? item.title)}
            <ListItem
              href={item.getLink()}
              typeof="dcat:Distribution"
              about={item.uri}
            >
              <div class="space-y-1">
                <span property="dct:title" class="block font-medium">
                  {item.title ?? item.identifier ?? item.uri ?? "Untitled distribution"}
                </span>
                {#if item.description}
                  <p class="text-muted-foreground text-sm">{item.description}</p>
                {/if}
                <div class="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {#if item.format}<span>Format: {item.format}</span>{/if}
                  {#if item.mediaType}<span>Media type: {item.mediaType}</span>{/if}
                  {#if item.byteSize}<span>Size: {item.byteSize}</span>{/if}
                </div>
              </div>
            </ListItem>
          {/each}
        </List>
      </Card.Content>
    </Card.Root>
  {/if}

  <Card.Root id="coverage" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="dataset-coverage-heading" class="text-xl font-semibold">Coverage</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="dataset-coverage-heading">
        <PropertyDisplay key="spatial" value={dataset.spatial} />
        <PropertyDisplay key="spatialResolutionInMeters" value={dataset.spatialResolutionInMeters} />
        <PropertyDisplay key="temporal" value={dataset.temporal} />
        <PropertyDisplay key="temporalResolution" value={dataset.temporalResolution} />
        <PropertyDisplay key="accrualPeriodicity" value={dataset.accrualPeriodicity} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="rights" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="dataset-rights-heading" class="text-xl font-semibold">Rights &amp; provenance</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="dataset-rights-heading">
        <PropertyDisplay key="accessRights" value={dataset.accessRights} />
        <PropertyDisplay key="license" value={dataset.license} />
        <PropertyDisplay key="rights" value={dataset.rights} />
        <PropertyDisplay key="conformsTo" value={dataset.conformsTo} />
        <PropertyDisplay key="qualifiedAttribution" value={dataset.qualifiedAttribution} />
        <PropertyDisplay key="wasGeneratedBy" value={dataset.wasGeneratedBy} />
      </PropertyList>
      <RareProperties title="More relationships">
        <PropertyDisplay key="relation" value={dataset.relation} hideEmpty />
        <PropertyDisplay key="qualifiedRelation" value={dataset.qualifiedRelation} hideEmpty />
        <PropertyDisplay key="hasPart" value={dataset.hasPart} hideEmpty />
        <PropertyDisplay key="isReferencedBy" value={dataset.isReferencedBy} hideEmpty />
        <PropertyDisplay key="hasVersion" value={dataset.hasVersion} hideEmpty />
        <PropertyDisplay key="isVersionOf" value={dataset.isVersionOf} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
