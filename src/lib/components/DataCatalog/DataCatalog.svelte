<script lang="ts">
	import type { ICatalog } from '../../types/dcat/Catalog';
	let { catalog } : { catalog: ICatalog }= $props();

	import Catalog from './DataCatalog.svelte'
	import Dataset from './Dataset.svelte';
</script>

<div>
	{#if catalog.title[0]}
	<h2>{catalog.title[0].value}</h2>
	{:else}
	<h2>n/a</h2>
	{/if}
	<ul>
		{#if catalog.catalog}
			{#each catalog.catalog as c}
				<li><Catalog catalog={c} /></li>
			{/each}
		{/if}
		{#each catalog.dataset as dataset}
			<li><Dataset dataset={dataset} /></li>
		{/each}
	</ul>
</div>

<style>
</style>