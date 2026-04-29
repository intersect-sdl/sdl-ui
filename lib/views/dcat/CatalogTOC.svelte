<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import type { Component } from "svelte";
  import { FileText, Folder, Layers, Server, Table } from "lucide-svelte";

  import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
  } from "$lib/components/ui/sidebar";
  import { cn } from "$lib/utils/cn.js";

  type CatalogLike = {
    catalog?: unknown[];
    dataset?: unknown[];
    service?: unknown[];
    resource?: unknown[];
    record?: unknown[];
  };

  type Props = {
    catalog: CatalogLike;
    /** Optional pass-through class for the outer nav. */
    class?: string;
  };

  let { catalog, class: className }: Props = $props();

  type Item = { id: string; label: string; icon?: Component };

  const sections: Item[] = [
    { id: "overview", label: "Overview" },
    { id: "contents", label: "Contents" },
    { id: "rights", label: "Rights & policy" },
    { id: "relationships", label: "Relationships" },
    { id: "versioning", label: "Versioning" },
  ];

  const memberGroups = $derived<Item[]>(
    [
      { id: "datasets", label: "Datasets", icon: Table, count: catalog?.dataset?.length ?? 0 },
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

  function handleNavigate(event: MouseEvent, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move focus for screen-reader / keyboard users.
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    activate(id);
    // Update the URL hash without triggering a jump.
    history.replaceState(null, "", `#${id}`);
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

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<nav
  aria-label="On this page"
  onkeydown={handleKeydown}
  class={cn("max-h-[calc(100vh-6rem)] overflow-y-auto text-sm", className)}
>
  <SidebarGroup label="On this page">
    <SidebarMenu>
      {#each sections as section (section.id)}
        <SidebarMenuItem>
          <SidebarMenuButton
            href={`#${section.id}`}
            isActive={active === section.id}
            onclick={(event) => handleNavigate(event, section.id)}
          >
            {#snippet children()}
              <span id={`toc-link-${section.id}`}>{section.label}</span>
            {/snippet}
          </SidebarMenuButton>
        </SidebarMenuItem>
      {/each}
    </SidebarMenu>
  </SidebarGroup>

  {#if memberGroups.length > 0}
    <SidebarSeparator />
    <SidebarGroup label="Members">
      <SidebarMenu>
        {#each memberGroups as group (group.id)}
          {@const Icon = group.icon}
          <SidebarMenuItem>
            <SidebarMenuButton
              href={`#${group.id}`}
              isActive={active === group.id}
              onclick={(event) => handleNavigate(event, group.id)}
            >
              {#snippet children()}
                {#if Icon}<Icon aria-hidden="true" />{/if}
                <span id={`toc-link-${group.id}`}>{group.label}</span>
              {/snippet}
            </SidebarMenuButton>
          </SidebarMenuItem>
        {/each}
      </SidebarMenu>
    </SidebarGroup>
  {/if}
</nav>
