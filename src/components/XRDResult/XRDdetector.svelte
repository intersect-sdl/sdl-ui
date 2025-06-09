<script lang="ts">
	import { CXRDdetector } from './XRDModel';

	export let detector: CXRDdetector;
</script>

{#if detector}
	<div class="m-1 border-2 p-1">
		<span>Type:</span><span>{detector.attributes['xsi:type']}</span>
		<span>ID:</span><span>{detector.attributes['id']}</span>
		<span>Name:</span><span>{detector.attributes['name']}</span>
		<span>Mode:</span><span>{detector.mode}</span>
		<span>phd:</span><span>{detector.phd[0].lowerLevel} {detector.phd[0].attributes['unit']}-{detector.phd[0].upperLevel} {detector.phd[0].attributes.unit}</span>
	</div>
{/if}
