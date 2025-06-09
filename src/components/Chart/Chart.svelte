<script lang="ts">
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

	import { onMount } from 'svelte';
	import { split } from 'postcss/lib/list';

	export let title: String;
	export let data: any;

	onMount(() => {
		fetch();
	});

	let _numbers = Array.from(data, Number);
	let _source: number[][] = [];

	for (let i = 0; i <= data.length; i++) {
		let angle = (3.50543322 + (i * 35.445) / 3600) * 2;

		_source.push([angle, data[i]]);
	}

	async function fetch() {
		// Initialize the echarts instance based on the prepared dom
		var myChart = echarts.init(document.getElementById('chart'));

		// Specify the configuration items and data for the chart
		var option = {
			title: {
				text: title
			},
			legend: {},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'cross'
				},
				backgroundColor: 'rgba(255, 255, 255, 0.8)',
				position: function (pos, params, el, elRect, size) {
					var obj = { top: 10 };
					obj[['left', 'right'][+(pos[0] < size.viewSize[0] / 2)]] = 30;
					return obj;
				},
				extraCssText: 'width: 170px'
			},
			axisPointer: {
				link: { xAxisIndex: 'all' },
				label: {
					backgroundColor: '#777',
				},
        snap: true
			},
			dataset: {
				source: _source
			},
			xAxis: {
				name: '2\u0398',
				nameLocation: 'center',
				nameGap: 30,
				max: 90,
				interval: 5,
			},
			yAxis: {
				name: 'Intensity',
				nameLocation: 'center',
				nameGap: 60,
				nameTextStyle: {
					fontWeight: 'bold'
				}
			},
			series: [
				{
					name: 'Counts',
					type: 'line',
					//symbol: 'circle',
					symbolSize: 0.1,
					encode: {
						// Map "amount" column to x-axis.
						x: 'angle',
						// Map "product" row to y-axis.
						y: 'count'
					},
				}
			]
		};

		console.log(option);

		// Display the chart using the configuration items and data just specified.
		myChart.setOption(option);
	}
</script>

<div>
	<div id="chart" class='w-100 h-96'></div>
</div>
