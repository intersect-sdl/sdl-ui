<script lang="ts">
	import { parseString } from 'xml2js';
	import Measurement from './RAW-BaCo2TeO6_20230609.xrdml?raw';

	import XRDSample from './XRDSample.svelte';
	import XRDScan from './XRDScan.svelte';
	import XRDdiffractedBeamPath from './XRDdiffractedBeamPath.svelte';
	import XRDincidentBeamPath from './XRDincidentBeamPath.svelte';
	import { CXRDMeasurements } from './XRDModel';
	import CollapsibleSection from '$lib/components/molecules/Collapsible/Collapsible.svelte';

	let measurement!: CXRDMeasurements;

	parseString(Measurement, function (err, result) {
		if (err) {
			console.log(err);
		}
		console.log(result['xrdMeasurements']);
		measurement = new CXRDMeasurements(result['xrdMeasurements']);
		console.log(measurement);
	});
</script>

<div class="m-1 border-2 p-1">
	{#if measurement}
		{@const m = measurement}
		{#if m.samples}
			<div class="m-1 border-2 p-1"><XRDSample samples={m.samples} /></div>
		{/if}
		<div class="m-1 border-2 p-1">
			<h2>Comment:</h2>
			{#each m.comments as comment}
				{#each comment.entries as entry}
					<p>{entry}</p>
				{/each}
			{/each}
		</div>
		{#if m.measurements}
			{@const measurements = m.measurements}
			<div class="m-1 border-2 p-1">
				{#if measurements.length === 1}
					<h2>Measurement:</h2>
				{:else}
					<h2>Measurements:</h2>
				{/if}
				{#each measurements as measurement}
					{@const m = measurement}
					{#if m.scans}
						<div class="m-1 border-2 p-1">
							{#each m.scans as scan}
								<XRDScan {scan} />
							{/each}
						</div>
					{/if}
					<div class="m-1 border-2 p-1">
						{#if 'measurementType' in m.attributes}
							<p><span>Measurement Type:</span>{m.attributes.measurementType}</p>
						{/if}
						{#if 'status' in m.attributes}
							<p><span>Status:</span>{m.attributes['status']}</p>
						{/if}
						{#if 'sampleMode' in m.attributes}
							<p><span>Sample Mode:</span>{m.attributes['sampleMode']}</p>
						{/if}
					</div>
					{#if m.diffractedBeamPath}
						<div class="m-1 border-2 p-1">
							<CollapsibleSection>
								<h3 slot="header">Diffracted Beam Path:</h3>
								<div slot="body">
									{#each m.diffractedBeamPath as bp}
										<XRDdiffractedBeamPath beamPath={bp} />
									{/each}
								</div>
							</CollapsibleSection>
						</div>
					{/if}
					{#if m.incidentBeamPath}
						<div class="m-1 border-2 p-1">
							<CollapsibleSection>
								<h3 slot="header">Incident Beam Path:</h3>
								<div slot="body">
									{#each m.incidentBeamPath as bp}
										<XRDincidentBeamPath beamPath={bp} />
									{/each}
								</div>
							</CollapsibleSection>
						</div>
					{/if}
				{/each}
			</div>
		{/if}
	{/if}
</div>
