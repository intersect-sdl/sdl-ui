<script lang="ts">
  import { BarChart, ChevronDown } from "lucide-svelte";
  import { slide } from "svelte/transition";

  let { catalog }: { catalog: any } = $props();

  interface ResourceGroup {
    label: string;
    property: string;
    items: { title?: string; uri?: string }[];
  }

  const groups = $derived<ResourceGroup[]>(
    [
      { label: "Resources", property: "dcat:resource", items: catalog?.resource ?? [] },
      { label: "Datasets", property: "dcat:dataset", items: catalog?.dataset ?? [] },
      { label: "Services", property: "dcat:service", items: catalog?.service ?? [] },
      { label: "Catalogs", property: "dcat:catalog", items: catalog?.catalog ?? [] },
      { label: "Catalog Records", property: "dcat:record", items: catalog?.record ?? [] },
    ].filter((g) => g.items.length > 0)
  );

  let openOverrides = $state<Record<string, boolean>>({});

  const openGroups = $derived<Record<string, boolean>>(
    Object.fromEntries(groups.map((g) => [g.label, openOverrides[g.label] ?? true]))
  );

  function toggleGroup(label: string) {
    openOverrides = { ...openOverrides, [label]: !(openGroups[label] ?? true) };
  }
</script>

<nav class="relative h-full w-full overflow-y-auto md:w-64 border-r border-border bg-background">
  {#each groups as group (group.label)}
    <div class="border-b border-border">
      <button
        type="button"
        class="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-foreground hover:bg-muted focus:outline-none"
        onclick={() => toggleGroup(group.label)}
        aria-expanded={openGroups[group.label] ?? true}
      >
        <span>{group.label}</span>
        <ChevronDown
          class="h-4 w-4 shrink-0 transition-transform duration-200 {openGroups[group.label] ? 'rotate-180' : ''}"
        />
      </button>

      {#if openGroups[group.label]}
        <ul class="pb-1" transition:slide={{ duration: 150 }}>
          {#each group.items as item (item.uri ?? item.title)}
            <li>
              <a
                href={item.uri ?? '/'}
                class="flex items-center gap-2 px-4 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <BarChart class="h-4 w-4 shrink-0 text-muted-foreground" />
                <span class="truncate">{item.title ?? item.uri ?? '(unnamed)'}</span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/each}

  {#if groups.length === 0}
    <p class="px-3 py-4 text-sm text-muted-foreground">No resources available.</p>
  {/if}
</nav>

<style></style>
