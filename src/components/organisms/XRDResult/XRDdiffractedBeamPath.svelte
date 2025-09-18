<script lang="ts">
    import XRDantiScatterSlit from "./XRDantiScatterSlit.svelte";
    import XRDsollerSlit from './XRDsollerSlit.svelte'
    import XRDdetector from "./XRDdetector.svelte";
    import XRDfilter from './XRDfilter.svelte';
    import { CXRDdiffractedBeamPath } from './XRDModel';

    export let beamPath: CXRDdiffractedBeamPath;
</script>

<div class="column-2 p-1 m-1 border-2">
    <h3>Anti Scatter Slit:</h3><p><XRDantiScatterSlit scatterSlit={beamPath.antiScatterSlit[0]} /></p>
</div>
<div  class="column-2 p-1 m-1 border-2">
    <h3>Detector:</h3><XRDdetector detector={beamPath.detector[0]} />
</div>
<div class="column-2 p-1 m-1 border-2">
    <h3>Filter:</h3><XRDfilter filter={beamPath.filter[0]} />
</div>
<div class="column-2 p-1 m-1 border-2">
{#if 'unit' in beamPath.radius[0].attributes}
    <h3>Radius:</h3>{beamPath.radius[0].value} {beamPath.radius[0].attributes.unit}
{/if}
</div>
<div  class="column-2 p-1 m-1 border-2">
    <h3>Soller Slit:</h3><XRDsollerSlit sollerSlit={beamPath.sollerSlit[0]} />
</div>