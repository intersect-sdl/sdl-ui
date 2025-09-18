<script lang="ts">
	import XRDdivergenceSlit from './XRDdivergenceSlit.svelte';
	import XRDsollerSlit from './XRDsollerSlit.svelte';
	import XRDfilter from './XRDfilter.svelte';
	import XRDmask from './XRDmask.svelte';
	import XRDXRayTube from './XRDXRayTube.svelte';
	import CollapsibleSection from '$lib/components/molecules/Collapsible/Collapsible.svelte';
	import { CXRDincidentBeamPath } from './XRDModel';

	export let beamPath: CXRDincidentBeamPath;
</script>

<section>
	<CollapsibleSection>
        <h2 slot='header'>XRay Tube</h2>
		<XRDXRayTube slot='body' data={beamPath.xRayTube[0]} />
	</CollapsibleSection>

	<div class="column-2 m-1 border-2 p-1">
		<p><span>Divergence Slit:</span><XRDdivergenceSlit slit={beamPath.divergenceSlit[0]} /></p>
	</div>
	<div class="column-2 m-1 border-2 p-1">
		<p><span>Filter:</span><XRDfilter filter={beamPath.filter[0]} /></p>
	</div>
	<div class="column-2 m-1 border-2 p-1">
		<p><span>Mask:</span><XRDmask mask={beamPath.mask[0]} /></p>
	</div>
	<div class="column-2 m-1 border-2 p-1">
		<p><span>Radius:</span>{beamPath.radius[0].value} {beamPath.radius[0].attributes.unit}</p>
	</div>
	<div class="column-2 m-1 border-2 p-1">
		<p><span>Soller Slit:</span><XRDsollerSlit sollerSlit={beamPath.sollerSlit[0]} /></p>
	</div>
</section>

<style>
    
</style>