<script lang="ts">
  import "$lib/components.css";
  import * as d3 from "d3";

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
    <table class="w-full text-sm text-left text-muted-foreground">
      <thead class="text-xs text-foreground uppercase bg-muted">
        <tr>
          {#each columns as col}
            <th
              class="px-2 py-1 cursor-pointer select-none"
              onclick={() => sortBy(col)}
            >
              {col}
              {#if sortColumn === col}
                <span>{sortAsc ? " ↑" : " ↓"}</span>
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody class="overflow-scroll">
        {#each paginatedData as row}
          <tr class="bg-background border-b hover:bg-muted/50">
            {#each columns as col}
              <td class="px-2 py-2">{row[col]}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  {#if paginated}
    <div class="relative w-full mx-auto p-4 flex justify-center items-center gap-2">
      <button
        type="button"
        onclick={() => handlePageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        class="px-3 py-1 text-sm rounded border border-input bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>
      <span class="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages}
      </span>
      <button
        type="button"
        onclick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        class="px-3 py-1 text-sm rounded border border-input bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  {/if}
</div>

<style>
</style>
