<script lang="ts">
	import { CXRDfilter } from './XRDModel';

	export let filter: CXRDfilter;
</script>

{#if filter}
	<div class="column-2 m-1 border-2 p-1">
        {#if 'id' in filter.attributes}
		<p><span>ID:</span><span>{filter.attributes['id']}</span></p>
        {/if}
        {#if 'name' in filter.attributes}
		<p><span>Name:</span><span>{filter.attributes['name']}</span></p>
        {/if}
        {#if 'unit' in filter.thickness[0].attributes}
		<p><span>thickness:</span><span>{filter.thickness[0].value} {filter.thickness[0].attributes['unit']}</span></p>
        {/if}
	</div>
{/if}
