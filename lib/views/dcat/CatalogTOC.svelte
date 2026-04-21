<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { Database, FileText, Folder, Layers, Server } from "lucide-svelte";
  import { ScrollArea } from "$lib/components/ui/scroll-area";

  type Catalog = {
    catalog?: { length?: number }[];
    dataset?: { length?: number }[];
    service?: { length?: number }[];
    resource?: { length?: number }[];
    record?: { length?: number }[];
  };

  type Props = {
    catalog: Catalog;
    /** Optional pass-through class for the outer nav. */
    class?: string;
  };

  let { catalog, class: className = "" }: Props = $props();

  type Item = { id: string; label: string; icon?: typeof Database };

  const sections: Item[] = [
    { id: "overview", label: "Overview" },
    { id: "contents", label: "Contents" },
    { id: "rights", label: "Rights & policy" },
    { id: "relationships", label: "Relationships" },
    { id: "versioning", label: "Versioning" },
  ];

  const memberGroups = $derived<Item[]>(
    [
      { id: "datasets", label: "Datasets", icon: Database, count: catalog?.dataset?.length ?? 0 },
      { id: "services", label: "Services", icon: Server, count: catalog?.service?.length ?? 0 },
      { id: "sub-catalogs", label: "Sub-catalogs", icon: Folder, count: catalog?.catalog?.length ?? 0 },
      { id: "records", label: "Catalog records", icon: Layers, count: catalog?.record?.length ?? 0 },
      { id: "resources", label: "Other resources", icon: FileText, count: catalog?.resource?.length ?? 0 },
    ]
      .filter((g) => g.count > 0)
      .map(({ id, label, icon }) => ({ id, label, icon }))
  );

  const allIds = $derived([...sections, ...memberGroups].map((s) => s.id));

  let active = $state<string>("overview");
  let observer: IntersectionObserver | null = null;

  function activate(id: string) {
    active = id;
  }

  function handleClick(event: MouseEvent, id: string) {
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Move focus for screen-reader / keyboard users.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      activate(id);
      // Update the URL hash without triggering a jump.
      history.replaceState(null, "", `#${id}`);
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    const ids = allIds;
    if (ids.length === 0) return;
    const idx = ids.indexOf(active);
    let next = idx;
    if (event.key === "ArrowDown") next = Math.min(idx + 1, ids.length - 1);
    else if (event.key === "ArrowUp") next = Math.max(idx - 1, 0);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = ids.length - 1;
    else return;
    event.preventDefault();
    const link = document.getElementById(`toc-link-${ids[next]}`);
    link?.focus();
    activate(ids[next]);
  }

  onMount(() => {
    if (typeof IntersectionObserver === "undefined") return;
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) activate((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    for (const id of allIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  });

  onDestroy(() => {
    observer?.disconnect();
    observer = null;
  });
</script>

<nav
  aria-label="On this page"
  class={`text-sm ${className}`}
>
  <ScrollArea class="max-h-[calc(100vh-6rem)]">
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div role="presentation" onkeydown={handleKeydown}>
    <p class="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      On this page
    </p>
    <ul class="space-y-0.5">
      {#each sections as section (section.id)}
        <li>
          <a
            id={`toc-link-${section.id}`}
            href={`#${section.id}`}
            onclick={(e) => handleClick(e, section.id)}
            aria-current={active === section.id ? "true" : undefined}
            class={`block min-h-11 rounded-md px-3 py-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${active === section.id ? "bg-muted font-semibold text-foreground" : "text-muted-foreground"}`}
          >
            {section.label}
          </a>
        </li>
      {/each}
    </ul>

    {#if memberGroups.length > 0}
      <p class="mt-4 px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Members
      </p>
      <ul class="space-y-0.5">
        {#each memberGroups as group (group.id)}
          {@const Icon = group.icon}
          <li>
            <a
              id={`toc-link-${group.id}`}
              href={`#${group.id}`}
              onclick={(e) => handleClick(e, group.id)}
              aria-current={active === group.id ? "true" : undefined}
              class={`flex min-h-11 items-center gap-2 rounded-md px-3 py-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${active === group.id ? "bg-muted font-semibold text-foreground" : "text-muted-foreground"}`}
            >
              {#if Icon}<Icon class="h-4 w-4 shrink-0" aria-hidden="true" />{/if}
              <span>{group.label}</span>
            </a>
          </li>
        {/each}
      </ul>
    {/if}
    </div>
  </ScrollArea>
</nav>
