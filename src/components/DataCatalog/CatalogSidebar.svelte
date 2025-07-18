<script lang="ts">
  import { Sidebar, SidebarDropdownWrapper, SidebarGroup, SidebarItem, SidebarButton, uiHelpers } from "flowbite-svelte";
  import { ChartOutline, GridSolid, MailBoxSolid, UserSolid } from "flowbite-svelte-icons";
  //import { page } from "$app/state";
  //let activeUrl = $state(page.url.pathname);
  //import PlusPlaceholder from "../../utils/PlusPlaceholder.svelte";
  const spanClass = "w-full flex-1 ms-3 whitespace-nowrap";
  const demoSidebarUi = uiHelpers();
  let isDemoOpen = $state(false);
  const closeDemoSidebar = demoSidebarUi.close;
  $effect(() => {
    isDemoOpen = demoSidebarUi.isOpen;
  });

  let { catalog }: { catalog: Catalog } = $props();
</script>

{#snippet renderItems(resources, label)}
  {#if resources && resources.length > 0}
    <SidebarDropdownWrapper label={label} btnClass="p-2" svgClass="h-2 w-2">
      {#each resources as resource}
        <SidebarItem label={resource.title} href="/" {spanClass}>
          {#snippet icon()}
            <ChartOutline class="h-5 w-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" />
          {/snippet}
        </SidebarItem>
      {/each}
    </SidebarDropdownWrapper>
  {/if}
{/snippet}

<div class="relative">
  <Sidebar class="z-50 h-full md:w-64" position="absolute" activeClass="p-2" nonActiveClass="p-2">
    <SidebarGroup class="w-full">
      {@render renderItems(catalog.resource, "Resources")}
      {@render renderItems(catalog.dataset, "Datasets")}
      {@render renderItems(catalog.service, "Services")}
      {@render renderItems(catalog.catalog, "Catalogs")}
      {@render renderItems(catalog.record, "Catalog Records")}
    </SidebarGroup>
  </Sidebar>
</div>

<style></style>
