<script lang="ts">
  import "$lib/components.css";
  import { Dataset } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";
  import { List, ListItem } from "$lib/components/ui/list";

  import { PropertyDisplay, PropertyList, RareProperties } from "$lib/views/resource";

  let { dataset }: { dataset: Dataset } = $props();
</script>

<div typeof="dcat:Dataset" about={dataset.uri} class="space-y-6 grid grid-cols-4 gap-2">
  <div class="space-y-6 col-span-3">
    {#if dataset.description}
      <p property="dct:description" class="text-lg text-muted-foreground">{dataset.description}</p>
    {/if}
    <PropertyList aria-labelledby="dataset-overview-heading">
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

  <h2 class="text-xl font-semibold">Distributions</h2>
  {#if dataset.distribution?.length}
        <List vocabTerm="dcat:distribution" layout="list" empty="No distributions.">
          {#each dataset.distribution as item (item.uri ?? item.identifier ?? item.title)}
            <ListItem href={item.getLink()} typeof="dcat:Distribution" about={item.uri}>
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
  {/if}
  </div>
  <div class="space-y-6">
      <h2 id="dataset-coverage" class="text-xl font-semibold">Coverage</h2>
      <PropertyList aria-labelledby="dataset-coverage-heading">
        <PropertyDisplay key="spatial" value={dataset.spatial} />
        <PropertyDisplay key="spatialResolutionInMeters" value={dataset.spatialResolutionInMeters} />
        <PropertyDisplay key="temporal" value={dataset.temporal} />
        <PropertyDisplay key="temporalResolution" value={dataset.temporalResolution} />
        <PropertyDisplay key="accrualPeriodicity" value={dataset.accrualPeriodicity} />
      </PropertyList>

      <h2 id="dataset-rights" class="text-xl font-semibold">Rights &amp; provenance</h2>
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
  </div>
</div>
