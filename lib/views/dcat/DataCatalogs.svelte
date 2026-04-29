<script lang="ts">
  import "$lib/components.css";
  import { Catalog, Dataset } from "@sdl/rdf/vocab/dcat";

  import { PanelLeft } from "lucide-svelte";

  import ResourceHeader from "$lib/views/resource/ResourceHeader.svelte";
  import RdfModeProvider from "$lib/views/resource/RdfModeProvider.svelte";
  import RdfModeToggle from "$lib/views/resource/RdfModeToggle.svelte";
  import { Skeleton } from "$lib/components/ui/skeleton";
  import { Alert, AlertDescription, AlertTitle } from "$lib/components/ui/alert";
  import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "$lib/components/ui/sheet";
  import { Button } from "$lib/components/ui/button";
  import { Separator } from "$lib/components/ui/separator";
  import * as Breadcrumb from "$lib/components/ui/breadcrumb";

  import CatalogTOC from "./CatalogTOC.svelte";
  import CatalogDetailView from "./CatalogDetailView.svelte";
  import DatasetDetailView from "./DatasetDetailView.svelte";

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();

  let selectedPath = $state<Catalog[]>([]);
  let selectedDataset = $state<{
    dataset: Dataset;
    catalogUri: string;
    rootUri: string;
  } | null>(null);

  function handleSelectCatalog(catalog: Catalog, rootCatalog: Catalog): void {
    const hasCurrentRoot = selectedPath[0]?.uri === rootCatalog.uri;
    const basePath = hasCurrentRoot && selectedPath.length > 0 ? selectedPath : [rootCatalog];

    const existingIndex = basePath.findIndex((item) => item.uri === catalog.uri);
    if (existingIndex >= 0) {
      selectedPath = basePath.slice(0, existingIndex + 1);
      selectedDataset = null;
      return;
    }

    selectedPath = [...basePath, catalog];
    selectedDataset = null;
  }

  function handleSelectDataset(dataset: Dataset, catalog: Catalog, rootCatalog: Catalog): void {
    const hasCurrentRoot = selectedPath[0]?.uri === rootCatalog.uri;
    const basePath = hasCurrentRoot && selectedPath.length > 0 ? selectedPath : [rootCatalog];

    const catalogIndex = basePath.findIndex((item) => item.uri === catalog.uri);
    selectedPath =
      catalogIndex >= 0 ? basePath.slice(0, catalogIndex + 1) : [...basePath, catalog];

    selectedDataset = {
      dataset,
      catalogUri: catalog.uri,
      rootUri: rootCatalog.uri,
    };
  }

  function handleBreadcrumbSelect(index: number, rootCatalog: Catalog): void {
    const hasCurrentRoot = selectedPath[0]?.uri === rootCatalog.uri;
    const basePath = hasCurrentRoot && selectedPath.length > 0 ? selectedPath : [rootCatalog];
    selectedPath = basePath.slice(0, index + 1);
    selectedDataset = null;
  }

  function handleBreadcrumbClick(event: MouseEvent, index: number, rootCatalog: Catalog): void {
    event.preventDefault();
    handleBreadcrumbSelect(index, rootCatalog);
  }
</script>

<RdfModeProvider showToggle={false}>
  {#snippet children()}
    <div
      xmlns:dcat="http://www.w3.org/ns/dcat#"
      xmlns:dcterms="http://purl.org/dc/terms/"
      class="bg-background text-foreground min-h-screen"
    >
      <a
        href="#main"
        class="focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:ring-ring sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:px-4 focus-visible:py-2 focus-visible:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        Skip to content
      </a>

      {#await catalogPromise}
        <div
          class="mx-auto max-w-6xl px-6 py-8"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <span class="sr-only">Loading catalog…</span>
          <div class="space-y-4">
            <Skeleton class="h-8 w-2/3" />
            <Skeleton class="h-4 w-1/2" />
          </div>
          <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <div class="hidden space-y-2 lg:block">
              <Skeleton class="h-4 w-24" />
              <Skeleton class="h-10 w-full" />
              <Skeleton class="h-10 w-full" />
              <Skeleton class="h-10 w-full" />
            </div>
            <div class="space-y-4">
              <Skeleton class="h-32 w-full" />
              <Skeleton class="h-48 w-full" />
              <Skeleton class="h-32 w-full" />
            </div>
          </div>
        </div>
      {:then loadedCatalog}
        {@const hasCurrentRoot = selectedPath[0]?.uri === loadedCatalog.uri}
        {@const activePath = hasCurrentRoot && selectedPath.length > 0 ? selectedPath : [loadedCatalog]}
        {@const displayCatalog = activePath[activePath.length - 1] ?? loadedCatalog}
        {@const activeDataset =
          selectedDataset?.rootUri === loadedCatalog.uri &&
          selectedDataset.catalogUri === displayCatalog.uri
            ? selectedDataset.dataset
            : null}
        {@const displayResource = activeDataset ?? displayCatalog}
        <article typeof={activeDataset ? "dcat:Dataset" : "dcat:Catalog"} about={displayResource.uri}>
          <header class="bg-background sticky top-0 z-30 border-b">
            <div class="mx-auto flex max-w-6xl items-start gap-3 px-6 py-4">
              <div class="min-w-0 flex-1">
                <ResourceHeader resource={displayResource} />
                <div class="mt-2">
                  <Breadcrumb.Root aria-label="Catalog navigation trail">
                    <Breadcrumb.List>
                      {#each activePath as item, index (item.uri ?? `${index}`)}
                        <Breadcrumb.Item>
                          {#if index < activePath.length - 1 || !!activeDataset}
                            <Breadcrumb.Link
                              href={item.getLink()}
                              onclick={(event) => handleBreadcrumbClick(event, index, loadedCatalog)}
                            >
                              {item.title ?? "Untitled catalog"}
                            </Breadcrumb.Link>
                          {:else}
                            <Breadcrumb.Page>{item.title ?? "Untitled catalog"}</Breadcrumb.Page>
                          {/if}
                        </Breadcrumb.Item>
                        {#if index < activePath.length - 1}
                          <Breadcrumb.Separator />
                        {/if}
                      {/each}
                      {#if activeDataset}
                        <Breadcrumb.Separator />
                        <Breadcrumb.Item>
                          <Breadcrumb.Page>
                            {activeDataset.title ?? "Untitled dataset"}
                          </Breadcrumb.Page>
                        </Breadcrumb.Item>
                      {/if}
                    </Breadcrumb.List>
                  </Breadcrumb.Root>
                </div>
              </div>
              <Separator orientation="vertical" class="mt-1 h-6" />
              <RdfModeToggle />
              <!-- Mobile TOC trigger -->
              {#if !activeDataset}
                <div class="lg:hidden">
                  <Sheet>
                    <SheetTrigger>
                      {#snippet child({ props })}
                        <Button
                          {...props}
                          variant="ghost"
                          size="icon"
                          aria-label="Open page navigation"
                        >
                          <PanelLeft class="size-4" aria-hidden="true" />
                        </Button>
                      {/snippet}
                    </SheetTrigger>
                    <SheetContent side="left" class="w-72 p-0 sm:w-80">
                      <SheetHeader class="border-b px-4 py-3">
                        <SheetTitle>On this page</SheetTitle>
                      </SheetHeader>
                      <div class="py-2">
                        <CatalogTOC catalog={displayCatalog} />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              {/if}
            </div>
          </header>

          <main
            id="main"
            tabindex="-1"
            class="mx-auto max-w-6xl px-6 py-8 focus:outline-none"
          >
            <h1 class="sr-only">
              {activeDataset?.title ?? displayCatalog.title ?? "Catalog"}
            </h1>
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
              {#if !activeDataset}
                <aside
                  aria-label="Page navigation"
                  class="hidden lg:sticky lg:top-20 lg:block lg:self-start"
                >
                  <CatalogTOC catalog={displayCatalog} />
                </aside>
              {/if}
              <div class="min-w-0">
                {#if activeDataset}
                  <DatasetDetailView dataset={activeDataset} />
                {:else}
                  <CatalogDetailView
                    catalog={displayCatalog}
                    selectedCatalogUri={displayCatalog.uri}
                    selectedDatasetUri={selectedDataset?.dataset.uri}
                    onSelectCatalog={(catalog) => handleSelectCatalog(catalog, loadedCatalog)}
                    onSelectDataset={(dataset, catalog) =>
                      handleSelectDataset(dataset, catalog, loadedCatalog)}
                  />
                {/if}
              </div>
            </div>
          </main>
        </article>
      {:catch error}
        <div class="mx-auto max-w-2xl px-6 py-12">
          <Alert variant="destructive">
            <AlertTitle>Unable to load catalog</AlertTitle>
            <AlertDescription>
              {error?.message ?? "An unknown error occurred."}
            </AlertDescription>
          </Alert>
        </div>
      {/await}
    </div>
  {/snippet}
</RdfModeProvider>
