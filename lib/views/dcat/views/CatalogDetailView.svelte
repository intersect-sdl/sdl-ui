<script lang="ts">
  import "$lib/app.css";
  import "$lib/components.css";
  import { Catalog } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";
  import { Separator } from "$lib/components/ui/separator";

  import CatalogListView from "./CatalogListView.svelte";
  import DatasetListView from "./DatasetListView.svelte";
  import ServiceListView from "./ServiceListView.svelte";
  import ResourceListView from "./ResourceListView.svelte";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { catalog }: { catalog: Catalog } = $props();
</script>

<div typeof="dcat:Catalog" about={catalog.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="overview-heading">
        <PropertyDisplay key="description" value={catalog.description} />
        <PropertyDisplay key="keyword" value={catalog.keyword} />
        <PropertyDisplay key="publisher" value={catalog.publisher} />
        <PropertyDisplay key="contactPoint" value={catalog.contactPoint} />
        <PropertyDisplay key="creator" value={catalog.creator} />
        <PropertyDisplay key="homepage" value={catalog.homepage} />
        <PropertyDisplay key="landingPage" value={catalog.landingPage} />
        <PropertyDisplay key="identifier" value={catalog.identifier} />
        <PropertyDisplay key="theme" value={catalog.theme} />
        <PropertyDisplay key="dcttype" value={catalog.dcttype} />
        <PropertyDisplay key="language" value={catalog.language} />
        <PropertyDisplay key="issued" value={catalog.issued} />
        <PropertyDisplay key="modified" value={catalog.modified} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="contents" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="contents-heading" class="text-xl font-semibold">Contents</h2>
    </Card.Header>
    <Card.Content class="space-y-6">
      {#if catalog.dataset?.length}
        <section id="datasets" tabindex="-1" class="scroll-mt-24 focus:outline-none">
          <DatasetListView datasets={catalog.dataset} />
        </section>
      {/if}
      {#if catalog.service?.length}
        <Separator />
        <section id="services" tabindex="-1" class="scroll-mt-24 focus:outline-none">
          <ServiceListView service={catalog.service} />
        </section>
      {/if}
      {#if catalog.catalog?.length}
        <Separator />
        <section id="sub-catalogs" tabindex="-1" class="scroll-mt-24 focus:outline-none">
          <CatalogListView catalogs={catalog.catalog} />
        </section>
      {/if}
      {#if catalog.resource?.length}
        <Separator />
        <section id="resources" tabindex="-1" class="scroll-mt-24 focus:outline-none">
          <ResourceListView resources={catalog.resource} />
        </section>
      {/if}
      {#if !catalog.dataset?.length && !catalog.service?.length && !catalog.catalog?.length && !catalog.resource?.length}
        <p role="status" class="text-muted-foreground text-sm">This catalog has no members.</p>
      {/if}
    </Card.Content>
  </Card.Root>

  <Card.Root id="rights" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="rights-heading" class="text-xl font-semibold">Rights &amp; provenance</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="rights-heading">
        <PropertyDisplay key="accessRights" value={catalog.accessRights} />
        <PropertyDisplay key="license" value={catalog.license} />
        <PropertyDisplay key="rights" value={catalog.rights} />
        <PropertyDisplay key="hasPolicy" value={catalog.hasPolicy} />
        <PropertyDisplay key="conformsTo" value={catalog.conformsTo} />
        <PropertyDisplay key="qualifiedAttribution" value={catalog.qualifiedAttribution} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="relationships" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="relationships-heading" class="text-xl font-semibold">Relationships</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="relationships-heading">
        <PropertyDisplay key="relation" value={catalog.relation} />
        <PropertyDisplay key="qualifiedRelation" value={catalog.qualifiedRelation} />
        <PropertyDisplay key="hasPart" value={catalog.hasPart} />
        <PropertyDisplay key="isReferencedBy" value={catalog.isReferencedBy} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="versioning" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="versioning-heading" class="text-xl font-semibold">Versioning</h2>
    </Card.Header>
    <Card.Content class="space-y-4">
      <PropertyList aria-labelledby="versioning-heading">
        <PropertyDisplay key="version" value={catalog.version} />
        <PropertyDisplay key="status" value={catalog.status} />
        <PropertyDisplay key="hasCurrentVersion" value={catalog.hasCurrentVersion} />
      </PropertyList>
      <RareProperties title="More versioning details">
        <PropertyDisplay key="hasVersion" value={catalog.hasVersion} hideEmpty />
        <PropertyDisplay key="previousVersion" value={catalog.previousVersion} hideEmpty />
        <PropertyDisplay key="replaces" value={catalog.replaces} hideEmpty />
        <PropertyDisplay key="versionNotes" value={catalog.versionNotes} hideEmpty />
        <PropertyDisplay key="first" value={catalog.first} hideEmpty />
        <PropertyDisplay key="last" value={catalog.last} hideEmpty />
        <PropertyDisplay key="prev" value={catalog.prev} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</div>
