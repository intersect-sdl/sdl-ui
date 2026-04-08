<script lang="ts">
    import { CXRDSample } from './XRDModel';

    export let samples: Array<CXRDSample>;
</script>

{#if samples.length == 1}
	<h2>Sample:</h2>
{:else}
	<h2>Samples:</h2>
{/if}
{#each samples as sample}
	<div class="columns-4">
		{#if 'type' in sample.attributes}
			<p><span>Type:</span>{sample.attributes.type}</p>
		{/if}
		<p><span>id:</span>{sample.id}</p>
		<p><span>name:</span>{sample.name}</p>
		<p><span>prepared by:</span>{sample.preparedBy}</p>
	</div>
{/each}
