<script context="module" lang="ts">
	export interface DataGridRow {
		cells: Array<DataGridCell>;
	}

	export interface DataGridCell {
		data: any;
		colspan: null | number;
		rowspan: null | number;
		headers: null | number | Array<number>;

		isHeader: boolean;
		abbr: String;
		scope: DataGridColumn | DataGridColumnGroup | DataGridRow | DataGridRowGroup;
	}

	export interface DataGridHeader {
        rows: Array<DataGridRow>;
    }
	export interface DataGridFooter {}
	export interface DataGridColumn {}
	export interface DataGridColumnGroup {}
	export interface DataGridRowGroup {}

	export interface DataGrid {
		header: DataGridHeader | null;
		footer: DataGridFooter | null;
		rows: Array<DataGridRow>;
	}
</script>

<script lang="ts">
	export let dataGrid: DataGrid;
</script>

<table>
	{#if dataGrid.header}
		<thead>
            {#each dataGrid.header.rows as row}
                <tr>
                    {#each row.cells as cell}
                        <th>{cell.data}</th>
                    {/each}
                </tr>
            {/each}
        </thead>
	{/if}
	<tbody>
		{#each dataGrid.rows as row}
			<tr>
				{#each row.cells as cell}
					<td colspan={cell.colspan} rowspan={cell.rowspan}>{cell.data}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
    {#if dataGrid.header}
		<tfoot>
            {#each dataGrid.header.rows as row}
                <tr>
                    {#each row.cells as cell}
                        <th>{cell.data}</th>
                    {/each}
                </tr>
            {/each}
        </tfoot>
	{/if}
</table>

<style>
	table {
		border: 1px solid;
		border-color: #1a9d96;
		border-radius: 5px;
	}

	th,
	td {
		text-align: center;
		margin: 5px;
		padding: 5px;
	}

	tr:nth-child(even) {
		background-color: rgba(150, 212, 212, 0.4);
	}

	tr:hover {
		background-color: #72a6a1;
	}
</style>
