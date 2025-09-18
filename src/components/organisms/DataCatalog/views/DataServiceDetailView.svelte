<script lang="ts">
    import "$lib/components/components.css";
    import { Catalog } from "@sdl/rdf/vocab/dcat";
    let { catalog }: { catalog: Catalog } = $props();
  
    import CatalogListView from "./CatalogListView.svelte";
    import DatasetListView from "./DatasetListView.svelte";
    import ThemeView from "./ThemeView.svelte";
    import KeywordView from "./KeywordView.svelte";
    import LandingPageView from "./LandingPageView.svelte";
    import ServiceListView from './ServiceListView.svelte';
    import RecourceListView from "./RecourceListView.svelte";
  
    import {
      DescriptionView,
      HasPartView,
      IdentifierView,
      PublisherView,
      IssuedView,
      ModifiedView,
      LanguageView,
      LicenseView,
      TypeView,
      RelationView,
      RightsView,
      QualifiedRelationView,
    } from "$lib/components/DCT";
  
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
        <KeywordView bind:keyword={catalog.keyword} />
        <DescriptionView bind:description={catalog.description} property="dcterms:description" />
        <PublisherView bind:publisher={catalog.publisher} />
        <LandingPageView bind:landingPage={catalog.landingPage} />
        <IdentifierView bind:identifier={catalog.identifier} />
      </div>
      <div class="border p-2">
        <!-- dcterms:accessRights -->
        <!-- dcterms:conformsTo -->
        <!-- dcat:contactPoint -->
        <!-- dcterms:creator -->
        <!-- dcterms:relation -->
        <RelationView bind:relation={catalog.relation} />
        <!-- dcat:qualifiedRelation -->
        <QualifiedRelationView bind:qualifiedRelation={catalog.qualifiedRelation} />
        <!-- prov:qualifiedAttribution -->
        <QualifiedAttributionView bind:qualifiedAttribution={catalog.qualifiedAttribution} />
        <!-- dcterms:rights -->
        <RightsView bind:rights={catalog.rights} />
        <!-- dcterms:hasPart -->
        <HasPartView bind:hasPart={catalog.hasPart} />
        <!-- odrl:hasPolicy -->
        <!-- dcterms:isReferencedBy -->
        <!-- dcat:previousVersion -->
        <!-- dcat:hasVersion -->
        <!-- dcat:hasCurrentVersion -->
        <!-- dcterms:issued -->
        <IssuedView bind:issued={catalog.issued} />
        <!-- dcterms:language -->
        <LanguageView bind:modified={catalog.language} />
        <!-- dcterms:license -->
        <LicenseView bind:license={catalog.license} />
        <!-- dcterms:modified -->
        <ModifiedView bind:modified={catalog.modified} />
        <!-- dcterms:replaces -->
        <!-- dcat:theme -->
        <ThemeView bind:theme={catalog.theme} />
        <!-- dcterms:type -->
        <TypeView bind:type={catalog.dcttype} />
        <!-- dcat:version -->
        <!-- adms:versionNotes -->
        <!-- adms:status -->
        <!-- dcat:first -->
        <!-- dcat:last -->
        <!-- dcat:prev -->
      </div>
    </div>
  </article>
  
  <style>
  </style>
  