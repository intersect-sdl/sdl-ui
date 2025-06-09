<script lang="ts">
	import Chart from '$lib/components/Chart/Chart.svelte';
    import { CXRDScan } from './XRDModel';
	import CollapsibleSection from '$lib/components/Collapsible/Collapsible.svelte';

    export let scan: CXRDScan;
</script>

<div class="columns-1 border-2 p-1 m-1">
	<Chart title="XRD" data={scan['datapoints'][0]['counts'][0]['_'].split(' ')} />
</div>


	<CollapsibleSection>
<h2 slot=header>Scan:</h2>
<div slot=body class="columns-1 border-2 p-1 m-1">
    <p><span>Mode:</span>{scan.attributes.mode}</p>
    <p><span>Status:</span>{scan.attributes.status}</p>
</div>
</CollapsibleSection>
<CollapsibleSection>
<h3 slot=header>Header:</h3>
<div slot=body class="columns-1 border-2 p-1 m-1">
    <p><span>Start Time:</span>{scan.header[0].startTimeStamp}</p>
    <p><span>End Time:</span>{scan.header[0].endTimeStamp}</p>
    <p><span>Author:</span>{scan.header[0].author[0].name}</p>
    <p><span>Source:</span>{scan.header[0].source[0].applicationSoftware[0]['_']}</p>
</div>

</CollapsibleSection>

<style>
    
</style>