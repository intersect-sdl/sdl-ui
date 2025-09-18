<script lang="ts">
  import "$lib/components/components.css";
  import { Table, TableBody, TableBodyCell, TableBodyRow, TableHead, TableHeadCell } from "flowbite-svelte";
  import * as d3 from "d3";

  import { PaginationNav, Pagination, PaginationItem } from "flowbite-svelte";

  let { data, columns }: { data: any[]; columns: any[] } = $props();
  let sortable = true;
  let paginated = true;
  let pageSize = 25;

  let currentPage = $state(1);
  let sortColumn = $state<string | null>(null);
  let sortAsc = $state(true);
  let sortedData = $state<any[]>([]);

  $effect(() => {
    sortedData = [...data];
  });

  function sortBy(col: string) {
    if (!sortable) return;

    if (sortColumn === col) {
      sortAsc = !sortAsc;
    } else {
      sortColumn = col;
      sortAsc = true;
    }

    sortedData = [...data].sort((a, b) => d3.ascending(a[col], b[col]) * (sortAsc ? 1 : -1));
  }

  const totalPages = $derived(Math.ceil(data.length / pageSize));

  let paginatedData = $derived(paginated ? sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sortedData);

  function handlePageChange(page: number) {
    currentPage = page;
  }
</script>

<div>
  <div class="w-full overflow-auto">
    <Table class="text-sm text-left text-gray-500">
      <TableHead class="text-xs text-gray-700 uppercase bg-gray-50">
        {#each columns as col}
          <TableHeadCell class="px-2 py-1 cursor-pointer" onclick={() => sortBy(col)}>
            {col}
            {#if sortColumn === col}
              <span>{sortAsc ? " ↑" : " ↓"}</span>
            {/if}
          </TableHeadCell>
        {/each}
      </TableHead>
      <TableBody class="overflow-scroll">
        {#each paginatedData as row}
          <TableBodyRow class="bg-white border-b hover:bg-gray-50">
            {#each columns as col}
              <TableBodyCell class="px-2 py-2">{row[col]}</TableBodyCell>
            {/each}
          </TableBodyRow>
        {/each}
      </TableBody>
    </Table>
    </div>

    {#if paginated}
      <div class="relative w-full mx-auto bg-linear-to-r p-6 bg-white dark:bg-gray-900 flex flex-col justify-center items-center gap-3">
        <PaginationNav {currentPage} {totalPages} onPageChange={handlePageChange} />
      </div>
    {/if}
</div>

<style>
</style>
