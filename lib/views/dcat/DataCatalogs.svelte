<script lang="ts">
  import "$lib/components.css";
  import { Catalog } from "@sdl/rdf/vocab/dcat";

  import { Menu } from "lucide-svelte";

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

  import CatalogTOC from "./CatalogTOC.svelte";
  import CatalogDetailView from "./views/CatalogDetailView.svelte";

  let { catalogPromise }: { catalogPromise: Promise<Catalog> } = $props();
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
      {:then catalog}
        <article typeof="dcat:Catalog" about={catalog.uri}>
          <header class="border-border bg-background/60 border-b">
            <div class="mx-auto flex max-w-6xl items-start gap-3 px-6 py-4">
              <div class="min-w-0 flex-1">
                <ResourceHeader resource={catalog} />
              </div>
              <RdfModeToggle />
              <!-- Mobile TOC trigger -->
              <div class="lg:hidden">
                <Sheet>
                  <SheetTrigger>
                    {#snippet child({ props })}
                      <Button
                        {...props}
                        variant="outline"
                        size="icon"
                        class="min-h-11 min-w-11"
                        aria-label="Open page navigation"
                      >
                        <Menu class="h-5 w-5" aria-hidden="true" />
                      </Button>
                    {/snippet}
                  </SheetTrigger>
                  <SheetContent side="left" class="w-72 sm:w-80">
                    <SheetHeader>
                      <SheetTitle>On this page</SheetTitle>
                    </SheetHeader>
                    <div class="px-2 pb-4">
                      <CatalogTOC {catalog} />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </header>

          <main
            id="main"
            tabindex="-1"
            class="mx-auto max-w-6xl px-6 py-8 focus:outline-none"
          >
            <h1 class="sr-only">{catalog.title ?? "Catalog"}</h1>
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
              <aside
                aria-label="Page navigation"
                class="hidden lg:sticky lg:top-20 lg:block lg:self-start"
              >
                <CatalogTOC {catalog} />
              </aside>
              <div class="min-w-0">
                <CatalogDetailView {catalog} />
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
