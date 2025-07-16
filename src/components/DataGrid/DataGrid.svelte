<script lang="ts">
  import { Table } from 'flowbite-svelte';
  import { onMount } from 'svelte';
  import * as d3 from 'd3';

  export let data: any[] = [];
  export let columns: string[] = [];
  export let sortable = true;
  export let paginated = true;
  export let pageSize = 25;

  let currentPage = 1;
  let sortedData = [];
  let sortColumn: string | null = null;
  let sortAsc = true;

  $: totalPages = Math.ceil(data.length / pageSize);
  $: paginatedData = paginated
    ? sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : sortedData;

  const sortBy = (col: string) => {
    if (!sortable) return;

    if (sortColumn === col) {
      sortAsc = !sortAsc;
    } else {
      sortColumn = col;
      sortAsc = true;
    }

    sortedData = [...data].sort((a, b) => {
      return d3.ascending(a[col], b[col]) * (sortAsc ? 1 : -1);
    });
  };

  onMount(() => {
    sortedData = [...data];
  });

  const nextPage = () => {
    if (currentPage < totalPages) currentPage++;
  };

  const prevPage = () => {
    if (currentPage > 1) currentPage--;
  };
</script>

<div xmlns:dcat="http://www.w3.org/ns/dcat#" xmlns:dcterms="http://purl.org/dc/terms/">
	<article>
<Table class="w-full text-sm text-left text-gray-500">
  <thead class="text-xs text-gray-700 uppercase bg-gray-50">
    <tr>
      {#each columns as col}
        <th
          class="px-6 py-3 cursor-pointer"
          on:click={() => sortBy(col)}
        >
          {col}
          {#if sortColumn === col}
            <span>{sortAsc ? ' ↑' : ' ↓'}</span>
          {/if}
        </th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each paginatedData as row}
      <tr class="bg-white border-b hover:bg-gray-50">
        {#each columns as col}
          <td class="px-3 py-2">{row[col]}</td>
        {/each}
      </tr>
    {/each}
  </tbody>
</Table>

{#if paginated}
  <div class="flex justify-between items-center mt-4">
    <button
      class="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
      on:click={prevPage}
      disabled={currentPage === 1}
    >
      Previous
    </button>

    <span class="text-sm text-gray-600">
      Page {currentPage} of {totalPages}
    </span>

    <button
      class="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
      on:click={nextPage}
      disabled={currentPage === totalPages}
    >
      Next
    </button>
  </div>
{/if}
</article>
</div>

<style>
</style>
