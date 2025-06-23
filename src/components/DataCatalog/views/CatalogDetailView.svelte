<script lang="ts">
  import "$lib/components/components.css";
  import { Catalog } from "@sdl/rdf/vocab/dcat";
  let { catalog }: { catalog: Catalog } = $props();

  import CatalogListView from "./CatalogListView.svelte";
  import DatasetListView from "./DatasetListView.svelte";
  import ThemeView from "./ThemeView.svelte";

  import ContactPoint from './ContactPoint.svelte';
  import KeywordView from "./KeywordView.svelte";
  import LandingPageView from "./LandingPageView.svelte";
  import ServiceListView from './ServiceListView.svelte';
  import RecourceListView from "./RecourceListView.svelte";
  import VersionView from "./VersionView.svelte";
  import PreviousVersion from './PreviousVersion.svelte';
  import HasCurrentVersion from './HasCurrentVersion.svelte';
  import HasVersion from './HasVersion.svelte';
  import First from './First.svelte';
  import Last from './Last.svelte';
  import Previous from './Previous.svelte';

  import { Status, VersionNotes } from '$lib/components/ADMS'

  import {
    AccessRights,
    ConformsTo,
    Creator,
    DescriptionView,
    HasPartView,
    IdentifierView,
    IsReferencedBy,
    IssuedView,
    ModifiedView,
    LanguageView,
    LicenseView,
    PublisherView,
    TypeView,
    RelationView,
    Replaces,
    RightsView,
    QualifiedRelationView
  } from "$lib/components/DCT";

  import { HasPolicy } from '$lib/components/ORDL';

  import { HomepageView } from "$lib/components/foaf";
  import { QualifiedAttributionView } from "$lib/components/Prov";

  import ResourceHeader from "$lib/components/Resource/ResourceHeader.svelte";
  import { Toolbar, ToolbarButton, ToolbarGroup } from "flowbite-svelte";
  import { CirclePlusOutline, EnvelopeOutline, ImageOutline } from "flowbite-svelte-icons";
</script>

<article typeof="dcat:Catalog" about={catalog.uri} class="p-4">
  <ResourceHeader resource={catalog} />
  <h2>Catalog Details:</h2>
  <div class="grid grid-cols-3 gap-4 border p-2">
    <div class="col-span-2 border p-2">
      <!-- dcat:keyword -->
      <KeywordView bind:keyword={catalog.keyword} />
      <!-- dcterms:description -->
      <DescriptionView bind:description={catalog.description} />
      <!-- dcterms:publisher -->
      <PublisherView bind:publisher={catalog.publisher} />
      <!-- foaf:homepage -->
      <HomepageView bind:homepage={catalog.homepage} />
      <!-- dcat:landingPage -->
      <LandingPageView bind:landingPage={catalog.landingPage} />
      <!-- dcterms:identifier -->
      <IdentifierView bind:identifier={catalog.identifier} />
      <!-- dcat:themeTaxonomy -->
      <!-- dcat:catalog -->
      <CatalogListView bind:catalogs={catalog.catalog} />
      <!-- dcat:dataset -->
      <DatasetListView datasets={catalog.dataset} />
      <!-- dcat:resource -->
      <RecourceListView resources={catalog.resource} />
      <!-- dcat:service -->
      <ServiceListView bind:service={catalog.service} />
      <!-- dcat:record -->
    </div>
    <div class="border p-2">
      <!-- dcterms:accessRights -->
      <AccessRights bind:accessRights={catalog.accessRights} />
      <!-- dcterms:conformsTo -->
      <ConformsTo bind:conformsTo={catalog.conformsTo} />
      <!-- dcat:contactPoint -->
      <ContactPoint bind:contactPoint={catalog.contactPoint} />
      <!-- dcterms:creator -->
      <Creator bind:creator={catalog.creator} />
      <!-- dcterms:issued -->
      <IssuedView bind:issued={catalog.issued} />
      <!-- dcterms:modified -->
      <ModifiedView bind:modified={catalog.modified} />
      <!-- dcterms:language -->
      <LanguageView bind:modified={catalog.language} />
      <!-- dcat:theme -->
      <ThemeView bind:theme={catalog.theme} />
      <!-- dcterms:type -->
      <TypeView bind:type={catalog.dcttype} />
      <!-- dcterms:relation -->
      <RelationView bind:relation={catalog.relation} />
      <!-- dcat:qualifiedRelation -->
      <QualifiedRelationView bind:qualifiedRelation={catalog.qualifiedRelation} />
      <!-- prov:qualifiedAttribution -->
      <QualifiedAttributionView bind:qualifiedAttribution={catalog.qualifiedAttribution} />
      <!-- dcterms:license -->
      <LicenseView bind:license={catalog.license} />
      <!-- dcterms:rights -->
      <RightsView bind:rights={catalog.rights} />
      <!-- dcterms:hasPart -->
      <HasPartView bind:hasPart={catalog.hasPart} />
      <!-- odrl:hasPolicy -->
      <HasPolicy bind:hasPolicy={catalog.hasPolicy} />
      <!-- dcterms:isReferencedBy -->
      <IsReferencedBy bind:isReferencedBy={catalog.isReferencedBy} />
      <!-- dcat:previousVersion -->
      <PreviousVersion bind:previosVersion={catalog.previosVersion} />
      <!-- dcat:hasVersion -->
      <HasVersion bind:hasVersion={catalog.hasVersion} />
      <!-- dcat:hasCurrentVersion -->
      <HasCurrentVersion bind:hasCurrentVersion={catalog.hasCurrentVersion} />
      <!-- dcterms:replaces -->
      <Replaces bind:replaces={catalog.replaces} />
      <!-- dcat:version -->
      <VersionView bind:version={catalog.version} />
      <!-- adms:versionNotes -->
      <VersionNotes bind:versionNotes={catalog.versionNotes} />
      <!-- adms:status -->
      <Status bind:status={catalog.status} />
      <!-- dcat:first -->
      <First bind:first={catalog.first} />
      <!-- dcat:last -->
      <Last bind:last={catalog.last} />
      <!-- dcat:prev -->
      <Previous bind:prev={catalog.prev} />
    </div>
  </div>
</article>

<style>
</style>
