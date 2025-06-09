<script lang="ts">
	import { Catalog as DCATCatalog } from '@sdl/rdf/vocab/dcat';
	let { catalog } : { catalog: DCATCatalog } = $props();

	import Catalog from './DataCatalog.svelte'
	import Dataset from './Dataset.svelte';
</script>

<div>
	{#if catalog.title}
	<h2>{catalog.title}</h2>
	{:else}
	<h2>n/a</h2>
	{/if}
	<ul>
		{#if catalog.catalog}
			{#each catalog.catalog as c}
				<li><Catalog catalog={c} /></li>
			{/each}
		{/if}
		{#if catalog.dataset && catalog.dataset.length > 0}
			{#each catalog.dataset as dataset}
				<li><Dataset dataset={dataset} /></li>
			{/each}
		{/if}
	</ul>
</div>

<style>
</style>