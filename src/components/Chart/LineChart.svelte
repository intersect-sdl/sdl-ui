<script lang="ts">
    import { onMount } from 'svelte';
    import { select, scaleLinear, line, curveMonotoneX } from 'd3';
    import XAxis from './XAxis.svelte';
    import YAxis from './YAxis.svelte';
  
    export let data: { x: number; y: number }[] = [];
  
    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 40, left: 40 };
  
    let svg: SVGSVGElement;
    let xScale;
    let yScale;
  
    onMount(() => {
      const xMin = Math.min(...data.map(d => d.x));
      const xMax = Math.max(...data.map(d => d.x));
      const yMax = Math.max(...data.map(d => d.y));
  
      xScale = scaleLinear()
        .domain([xMin, xMax])
        .range([margin.left, width - margin.right]);
  
      yScale = scaleLinear()
        .domain([0, yMax])
        .range([height - margin.bottom, margin.top]);
  
      const lineGenerator = line<{ x: number; y: number }>()
        .x(d => xScale(d.x))
        .y(d => yScale(d.y))
        .curve(curveMonotoneX);
  
      const container = select(svg);
      container.selectAll('g.plot').remove(); // clear old line
  
      container
        .append('g')
        .attr('class', 'plot')
        .append('path')
        .datum(data)
        .attr('fill', 'none')
        .attr('stroke', 'steelblue')
        .attr('stroke-width', 2)
        .attr('d', lineGenerator);
    });
  </script>
  
  <svg bind:this={svg} width={width} height={height}>
    {#if xScale && yScale}
      <XAxis scale=xScale transform={`translate(0,${height - margin.bottom})`} />
      <YAxis scale=yScale transform={`translate(${margin.left},0)`} />
    {/if}
  </svg>
  