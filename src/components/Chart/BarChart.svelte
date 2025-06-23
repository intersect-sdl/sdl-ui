<script lang="ts">
    import { onMount } from 'svelte';
    import { select } from 'd3';
    import { createXScale, createYScale } from './utils/scales';
    import XAxis from './XAxis.svelte';
    import YAxis from './YAxis.svelte';
    import type { BarChartDatum } from './types';

    export let data: BarChartDatum[] = [];

    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 40, left: 40 };

    let svg: SVGSVGElement;
    let xScale;
    let yScale;

    onMount(() => {
        xScale = createXScale(data, width, margin);
        yScale = createYScale(data, height, margin);

        const container = select(svg);
        container.selectAll('g.bars').remove(); // prevent redraw overlap

        container
        .append('g')
        .attr('class', 'bars')
        .attr('fill', 'steelblue')
        .selectAll('rect')
        .data(data)
        .join('rect')
        .attr('x', d => xScale(d.name)!)
        .attr('y', d => yScale(d.value))
        .attr('height', d => yScale(0) - yScale(d.value))
        .attr('width', xScale.bandwidth());
    });
</script>

<svg bind:this={svg} width={width} height={height}>
  {#if xScale && yScale}
    <XAxis scale={xScale} transform={`translate(0,${height - margin.bottom})`} />
    <YAxis scale={yScale} transform={`translate(${margin.left},0)`} />
  {/if}
</svg>