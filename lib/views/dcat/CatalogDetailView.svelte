<script lang="ts">
  import "$lib/app.css";
  import "$lib/components.css";
  import { Catalog, Dataset } from "@sdl/rdf/vocab/dcat";

  import * as Card from "$lib/components/ui/card";
  import { Separator } from "$lib/components/ui/separator";
  import { List, ListItem } from "$lib/components/ui/list";

  import * as Tabs from "$lib/components/ui/tabs/index.js";
  import { Button } from "$lib/components/ui/button/index.js";

  import { PropertyDisplay, PropertyList, RareProperties } from "$lib/views/resource";

  type Props = {
    catalog: Catalog;
    selectedCatalogUri?: string;
    selectedDatasetUri?: string;
    onSelectCatalog?: (catalog: Catalog) => void;
    onSelectDataset?: (dataset: Dataset, catalog: Catalog) => void;
  };

  let { catalog, selectedCatalogUri, selectedDatasetUri, onSelectCatalog, onSelectDataset }: Props = $props();

  function selectCatalog(event: MouseEvent, item: Catalog): void {
    if (!onSelectCatalog) return;
    event.preventDefault();
    onSelectCatalog(item);
  }

  function selectDataset(event: MouseEvent, item: Dataset): void {
    if (!onSelectDataset) return;
    event.preventDefault();
    onSelectDataset(item, catalog);
  }
</script>

<div typeof="dcat:Catalog" about={catalog.uri} class="space-y-6 grid grid-cols-4 gap-2">
  <div class="space-y-6 col-span-3">
    {#if catalog.description}
      <p property="dct:description" class="text-lg text-muted-foreground">{catalog.description}</p>
    {/if}
    <PropertyList aria-labelledby="overview-heading">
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

    <Tabs.Root value="datasets">
      <Tabs.List>
        <Tabs.Trigger value="datasets">Datasets</Tabs.Trigger>
        <Tabs.Trigger value="dataservice">Services</Tabs.Trigger>
        <Tabs.Trigger value="catalog">Sub-catalogs</Tabs.Trigger>
        <Tabs.Trigger value="resource">Resources</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="datasets">
        {#if catalog.dataset?.length}
          <List vocabTerm="dcat:dataset" empty="No datasets.">
            {#each catalog.dataset as item (item.uri ?? item.title)}
              <ListItem href={item.getLink()} selected={item.uri === selectedDatasetUri} onclick={(event) => selectDataset(event, item)}>
                <span property="dct:title" class="font-medium">{item.title}</span>
              </ListItem>
            {/each}
          </List>
        {:else}
          <p role="status" class="text-muted-foreground text-sm">No datasets.</p>
          <Button href="/catalogs/new">Register dataset</Button>
        {/if}
      </Tabs.Content>
      <Tabs.Content value="dataservice">
        {#if catalog.service?.length}
          <List vocabTerm="dcat:service" empty="No services.">
            {#each catalog.service as item (item.uri ?? item.title)}
              <ListItem href={item.getLink()}>
                <span property="dct:title" class="font-medium">{item.title}</span>
              </ListItem>
            {/each}
          </List>
        {:else}
          <p role="status" class="text-muted-foreground text-sm">No services.</p>
        {/if}
      </Tabs.Content>
      <Tabs.Content value="catalog">
        {#if catalog.catalog?.length}
          <List vocabTerm="dcat:catalog" empty="No catalogs.">
            {#each catalog.catalog as item (item.uri ?? item.title)}
              <ListItem href={item.getLink()} selected={item.uri === selectedCatalogUri} onclick={(event) => selectCatalog(event, item)}>
                <span property="dct:title" class="font-medium">{item.title}</span>
              </ListItem>
            {/each}
          </List>
        {:else}
        <div class="space-y-2">
          <p role="status" class="text-muted-foreground text-sm">No catalogs.</p>
          <Button href="/catalogs/new">Register catalog</Button></div>
        {/if}
      </Tabs.Content>
      <Tabs.Content value="resource">
        {#if catalog.resource?.length}
          <List vocabTerm="dcat:resource" empty="No resources.">
            {#each catalog.resource as item (item.uri ?? item.title)}
              <ListItem href={item.getLink()}>
                <span property="dct:title" class="font-medium">{item.title}</span>
              </ListItem>
            {/each}
          </List>
        {:else}
          <p role="status" class="text-muted-foreground text-sm">No resources.</p>
        {/if}
      </Tabs.Content>
    </Tabs.Root>
  </div>
  <div>
    <h2 id="rights" class="text-xl font-semibold">Rights &amp; provenance</h2>
    <PropertyList aria-labelledby="rights">
      <PropertyDisplay key="accessRights" value={catalog.accessRights} />
      <PropertyDisplay key="license" value={catalog.license} />
      <PropertyDisplay key="rights" value={catalog.rights} />
      <PropertyDisplay key="hasPolicy" value={catalog.hasPolicy} />
      <PropertyDisplay key="conformsTo" value={catalog.conformsTo} />
      <PropertyDisplay key="qualifiedAttribution" value={catalog.qualifiedAttribution} />
    </PropertyList>

    <h2 id="relationships" class="text-xl font-semibold">Relationships</h2>
    <PropertyList aria-labelledby="relationships">
      <PropertyDisplay key="relation" value={catalog.relation} />
      <PropertyDisplay key="qualifiedRelation" value={catalog.qualifiedRelation} />
      <PropertyDisplay key="hasPart" value={catalog.hasPart} />
      <PropertyDisplay key="isReferencedBy" value={catalog.isReferencedBy} />
    </PropertyList>

    <h2 id="versioning" class="text-xl font-semibold">Versioning</h2>
    <PropertyList aria-labelledby="versioning">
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
  </div>
</div>
