<script lang="ts">
	import type { Action } from 'svelte/action';

	import * as echarts from 'echarts/core';
	import { BarChart, LineChart } from 'echarts/charts';

	import {
		TitleComponent,
		TooltipComponent,
		GridComponent,
		// Dataset
		DatasetComponent,
		// Built-in transform (filter, sort)
		TransformComponent,
		LegendComponent
	} from 'echarts/components';

	import { LabelLayout, UniversalTransition } from 'echarts/features';
	import { CanvasRenderer } from 'echarts/renderers';

	import type {
		// The series option types are defined with the SeriesOption suffix
		BarSeriesOption,
		LineSeriesOption
	} from 'echarts/charts';

	// The component option types are defined with the ComponentOption suffix
	import type {
		TitleComponentOption,
		TooltipComponentOption,
		GridComponentOption,
		DatasetComponentOption
	} from 'echarts/components';

	import type { ComposeOption } from 'echarts/core';

	// Create an Option type with only the required components and charts via ComposeOption
	type ECOption = ComposeOption<
		| BarSeriesOption
		| LineSeriesOption
		| TitleComponentOption
		| TooltipComponentOption
		| GridComponentOption
		| DatasetComponentOption
	>;

	// Register the required components
	echarts.use([
		TitleComponent,
		TooltipComponent,
		GridComponent,
		DatasetComponent,
		TransformComponent,
		BarChart,
		LineChart,
		LabelLayout,
		UniversalTransition,
		CanvasRenderer,
		LegendComponent
	]);

	import result from './result.json';

	let time = new Date(result.StartTime).toLocaleString();

	console.log(result);

	const setupChart: Action = (node) => {
		var option = {
			dataset: {
				dimensions: [
					'Balance Flow_mL/min',
					'Channel A Flow_%',
					'Channel A Flow_mL/min',
					'Channel B Flow_%',
					'Channel B Flow_mL/min',
					'Power Delivered_W',
					'Power Request on Power Supply_W',
					'Procedure Step Id',
					'Results Step Id',
					'Sample Flow_mL/min',
					'Set Point Temperature_\u00b0C',
					'Time_min',
					'Uncalibrated Temperature_\u00b0C',
					'Weight Change_%',
					'Weight_mg'
				],

				source: result.Results.Original.Rows
			},
			xAxis: {},
			yAxis: {},
			series: [
				{
					type: 'line',
					symbol: 'none',
					encode: { x: 'Time_min', y: 'Weight_mg' }
				},
				{
					type: 'line',
					symbol: 'none',
					encode: { x: 'Time_min', y: 'Weight Change_%' }
				}
			]
		};

		var myChart = echarts.init(node);
		// Display the chart using the configuration items and data just specified.
		myChart.setOption(option);
	};
</script>

<div>
	<hgroup>
		<h1>TGA Mass Spectrum Result</h1>
		<span>Start Date:<time datetime={result.StartTime}>{time}</time></span>
		{#if result.Operators.length == 1}
			<span>Operator: {result.Operators[0].Name}</span>
		{:else}
			<div><span>Operators:</span>{result.Operators[0].Name}</div>
		{/if}
	</hgroup>
	<div class='w-100 h-96' use:setupChart></div>

	<div class="divide-y border rounded-lg">
		<details class="group">
			<summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-medium hover:bg-muted/50">
				Sample:
			</summary>
			<div class="px-4 py-3">
				<ul class="list-none space-y-1 text-sm text-muted-foreground">
					<li>Name: { result.Sample.Name }</li>
					<li>Mass: { result.Sample.Mass.Value } { result.Sample.Mass.Unit.Name }</li>
					<li>Pan Number: { result.Sample.PanNumber }</li>
					<li>Pan Type: { result.Sample.PanType }</li>
					<li>Notes: {result.Sample.Notes}</li>
				</ul>
			</div>
		</details>

		<details class="group">
			<summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-medium hover:bg-muted/50">
				Analyses:
			</summary>
		</details>

		<details class="group">
			<summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-medium hover:bg-muted/50">
				Procedure: {result.Procedure.Name}
			</summary>
			<div class="px-4 py-3">
				<div class="divide-y border rounded-lg pl-2">
					<details class="group">
						<summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-medium hover:bg-muted/50">
							Configuration:
						</summary>
						<div class="px-4 py-3">
							{#each result.Procedure.Configuration.InstrumentConfigurations as Configuration}
								<ul class="list-none space-y-1 text-sm text-muted-foreground">
									<li>Start Experiment After Weight Stabilization: {Configuration.StartExperimentAfterWeightStabilization}</li>
									<li>Enable Air Cool: {Configuration.EnableAirCool}</li>
									<li>Air Cool Until Temperature Is Below: {Configuration.AirCoolUntilTemperatureIsBelow}</li>
									<li>End Of Test Delay: {Configuration.EndOfTestDelay}</li>
									<li>Use Default Calibrations: {Configuration.UseDefaultCalibrations}</li>
									<li>Reference Pan Number: {Configuration.ReferencePanNumber}</li>
									<li>Reference Pan Type: {Configuration.ReferencePanType}</li>
									<li>Company Name: {Configuration.CompanyName}</li>
									<li>Name: {Configuration.Name}</li>
									<li>Type: {Configuration.Type}</li>
									<li>Serial Number: {Configuration.SerialNumber}</li>
									<li>IP Address: {Configuration.IPAddress}</li>
									<li>Location: {Configuration.Location}</li>
									<li>DisplayType: {Configuration.DisplayType}</li>
									<li>Sampling Rate: {Configuration.SamplingRate}</li>
									<li>Gas 1 Type: {Configuration.Gas1Type}</li>
									<li>Gas 2 Type: {Configuration.Gas2Type}</li>
									<li>Gas 3 Type: {Configuration.Gas3Type}</li>
									<li>Gas 4 Type: {Configuration.Gas4Type}</li>
									<li>Total Sample Flow: {Configuration.TotalSampleFlow}</li>
									<li>Channel B Gas Percentage: {Configuration.ChannelBGasPercentage}</li>
									<li>Channel A Selected Gas: {Configuration.ChannelASelectedGas}</li>
									<li>Channel B SelectedGas: {Configuration.ChannelBSelectedGas}</li>
									<li>Thermocouple Type: {Configuration.ThermocoupleType}</li>
									<li>Exotherm Direction: {Configuration.ExothermDirection}</li>
									<li>Sampling Mode: {Configuration.SamplingMode}</li>
									<li>Versions: {Configuration.Versions}</li>
									<li>Calibrations: {Configuration.Calibrations}</li>
								</ul>
							{/each}
						</div>
					</details>
				</div>
			</div>
		</details>

		<details class="group">
			<summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-medium hover:bg-muted/50">
				Log:
			</summary>
			<div class="px-4 py-3 overflow-x-auto">
				<table class="w-full text-sm text-left text-muted-foreground">
					<thead class="text-xs text-foreground uppercase bg-muted">
						<tr>
							<th class="px-4 py-2">Type</th>
							<th class="px-4 py-2">Description</th>
							<th class="px-4 py-2">Created On</th>
							<th class="px-4 py-2">Created By</th>
						</tr>
					</thead>
					<tbody>
						{#each result.Log as entry}
							<tr class="border-b hover:bg-muted/30">
								<td class="px-4 py-2">{ entry.Type }</td>
								<td class="px-6 py-4 font-medium">{ entry.Description }</td>
								<td class="px-4 py-2">{ entry.CreatedOn }</td>
								<td class="px-4 py-2">{ entry.CreatedBy.Name }</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</details>
	</div>
</div>

<style>
</style>
