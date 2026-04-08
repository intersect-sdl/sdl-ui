<script lang="ts">
    import { scaleLinear, select } from 'd3';
  
    export let ranges: number[] = []; // e.g., [60, 80, 100]
    export let actual: number;
    export let target: number;
  
    const vbWidth = 1000;
    const vbHeight = 100;
  
    let svg: SVGSVGElement;
  
    $: if (svg && ranges.length && actual !== undefined && target !== undefined) {
      const maxRange = Math.max(...ranges, actual, target);
  
      const x = scaleLinear()
        .domain([0, maxRange])
        .range([0, vbWidth]);
  
      const container = select(svg);
      container.selectAll('*').remove();
  
      // 1. Background Ranges
      const rangeColors = ['#666', '#999', '#ccc'];
      container
        .selectAll('rect.range')
        .data(ranges.slice().reverse())
        .join('rect')
        .attr('class', 'range')
        .attr('x', 0)
        .attr('y', 20)
        .attr('height', 60)
        .attr('width', d => x(d))
        .attr('fill', (d, i) => rangeColors[i] || '#eee');
  
      // 2. Actual Measure
      container
        .append('rect')
        .attr('class', 'measure')
        .attr('x', 0)
        .attr('y', 35)
        .attr('height', 30)
        .attr('width', x(actual))
        .attr('fill', 'steelblue');
  
      // 3. Target Marker
      container
        .append('line')
        .attr('class', 'target')
        .attr('x1', x(target))
        .attr('x2', x(target))
        .attr('y1', 20)
        .attr('y2', 80)
        .attr('stroke', 'black')
        .attr('stroke-width', 5);
    }
  </script>
  
  <svg
    bind:this={svg}
    viewBox={`0 0 ${vbWidth} ${vbHeight}`}
    preserveAspectRatio="xMinYMid meet"
  />
  