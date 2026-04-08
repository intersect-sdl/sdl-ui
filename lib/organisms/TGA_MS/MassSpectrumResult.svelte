<script lang="ts">
	import type { Action } from 'svelte/action';
	import { AccordionItem, Accordion } from 'flowbite-svelte';
	import { List, Li } from 'flowbite-svelte';
    import { Table, TableBody, TableBodyCell, TableBodyRow, TableHead, TableHeadCell, Checkbox, TableSearch } from 'flowbite-svelte';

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
					'Set Point Temperature_°C',
					'Time_min',
					'Uncalibrated Temperature_°C',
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
	<Accordion flush>
        <AccordionItem>
            <span slot=header>Sample:</span>
            <List list="none">
                <Li>Name: { result.Sample.Name }</Li>
                <Li>Mass: { result.Sample.Mass.Value } { result.Sample.Mass.Unit.Name } </Li>
                <Li>Pan Number: { result.Sample.PanNumber }</Li>
                <Li>Pan Type: { result.Sample.PanType }</Li>
                <Li>Notes: {result.Sample.Notes}</Li>
            </List>
        </AccordionItem>
        <AccordionItem>
            <span slot=header>Analyses:</span>
        </AccordionItem>
		<AccordionItem>
			<span slot="header">Procedure: {result.Procedure.Name}</span>
			<Accordion flush defaultClass='pl-2'>
				<AccordionItem>
					<span slot="header">Configuration:</span>
					{#each result.Procedure.Configuration.InstrumentConfigurations as Configuration}
						<List list="none">
							<Li
								>Start Experiment After Weight Stabilization: {Configuration.StartExperimentAfterWeightStabilization}</Li
							>
							<Li>Enable Air Cool: {Configuration.EnableAirCool}</Li>
							<Li
								>Air Cool Until Temperature Is Below: {Configuration.AirCoolUntilTemperatureIsBelow}</Li
							>
							<Li>End Of Test Delay: {Configuration.EndOfTestDelay}</Li>
							<Li>Use Default Calibrations: {Configuration.UseDefaultCalibrations}</Li>
							<Li>Reference Pan Number: {Configuration.ReferencePanNumber}</Li>
							<Li>Reference Pan Type: {Configuration.ReferencePanType}</Li>
							<Li>Company Name: {Configuration.CompanyName}</Li>
							<Li>Name: {Configuration.Name}</Li>
							<Li>Type: {Configuration.Type}</Li>
							<Li>Serial Number: {Configuration.SerialNumber}</Li>
							<Li>IP Address: {Configuration.IPAddress}</Li>
							<Li>Location: {Configuration.Location}</Li>
							<Li>DisplayType: {Configuration.DisplayType}</Li>
							<Li>Sampling Rate: {Configuration.SamplingRate}</Li>
							<Li>Gas 1 Type: {Configuration.Gas1Type}</Li>
							<Li>Gas 2 Type: {Configuration.Gas2Type}</Li>
							<Li>Gas 3 Type: {Configuration.Gas3Type}</Li>
							<Li>Gas 4 Type: {Configuration.Gas4Type}</Li>
							<Li>Total Sample Flow: {Configuration.TotalSampleFlow}</Li>
							<Li>Channel B Gas Percentage: {Configuration.ChannelBGasPercentage}</Li>
							<Li>Channel A Selected Gas: {Configuration.ChannelASelectedGas}</Li>
							<Li>Channel B SelectedGas: {Configuration.ChannelBSelectedGas}</Li>
							<Li>Thermocouple Type: {Configuration.ThermocoupleType}</Li>
							<Li>Exotherm Direction: {Configuration.ExothermDirection}</Li>
							<Li>Sampling Mode: {Configuration.SamplingMode}</Li>
							<Li>Versions: {Configuration.Versions}</Li>
							<Li>Calibrations: {Configuration.Calibrations}</Li>
						</List>
					{/each}
				</AccordionItem>
			</Accordion>
		</AccordionItem>
        <AccordionItem>
            <span slot=header>Log:</span>
            <Table width='100%' divClass='w-100'>
                <TableHead>
                    <TableHeadCell>Type</TableHeadCell>
                    <TableHeadCell>Description</TableHeadCell>
                    <TableHeadCell>Created On</TableHeadCell>
                    <TableHeadCell>Created By</TableHeadCell>
                </TableHead>
                <TableBody>
                    {#each result.Log as entry }
                        <TableBodyRow>
                            <TableBodyCell>{ entry.Type }</TableBodyCell>
                            <TableBodyCell tdClass='px-6 py-4 font-medium'>{ entry.Description }</TableBodyCell>
                            <TableBodyCell>{ entry.CreatedOn }</TableBodyCell>
                            <TableBodyCell>{ entry.CreatedBy.Name }</TableBodyCell>
                        </TableBodyRow>
                    {/each}
                </TableBody>
            </Table>
        </AccordionItem>
	</Accordion>
</div>

<style>
</style>
