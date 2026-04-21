<script lang="ts">
  import "$lib/components.css";
  import Header from "$lib/components/ui/header/Header.svelte";
  import {
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
  } from "$lib/components/ui/sidebar/index.js";
  import DataGrid from "$lib/features/data-grid/DataGrid.svelte";
  import * as d3 from "d3";

  const dataFiles = ["/Poplar_VOC_GWAS_Traits_V7.csv", "/Poplar_VOC_ModelValidation_2025_Notebook.csv"];
  let data = $state([]);

  function loadData(file) {
    return new Promise((resolve, reject) => {
      d3.csv(file)
        .then((data) => {
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  let selectedFile = $state(dataFiles[0]);
</script>

<div class="min-h-screen min-w-screen overflow-hidden">
  <Header />

  <div class="flex flex-nowrap w-full overflow-hidden">
    <SidebarProvider>
      <Sidebar collapsible="none" class="flex-none">
        <SidebarHeader>
          <span class="text-lg font-semibold px-2">Logo</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/">Home</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>

    <main class="p-4 flex-1 overflow-hidden">
      <div class="p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700 mt-1 overflow-hidden">
        <div class="mt-4 p-4 bg-gray-100 rounded-lg">
          <div class="mt-2 flex">
            <label for="dataFile" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white flex-none">Select Data File:</label>
            <select
              id="dataFile"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              bind:value={selectedFile}
            >
              {#each dataFiles as file}
                <option value={file}>{file}</option>
              {/each}
            </select>
          </div>
        </div>
        <div class="mt-4 p-4 bg-gray-100 rounded-lg">
          {#await loadData(selectedFile) then data}
            <DataGrid {data} columns={data.length > 0 ? Object.keys(data[0]) : []} />
          {:catch error}
            <p class="text-red-500">Error loading data: {error.message}</p>
          {/await}
        </div>
      </div>
    </main>
  </div>
</div>
