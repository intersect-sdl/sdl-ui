<script lang="ts">
	import type { ICatalog as Catalog } from './DCAT/Catalog';
	export let catalog: Catalog;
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
				<li><svelte:self catalog={c} /></li>
			{/each}
		{/if}
		{#each catalog.dataset as dataset}
			<li>{dataset.title[0].value}</li>
		{/each}
	</ul>
</div>

<style>
</style>