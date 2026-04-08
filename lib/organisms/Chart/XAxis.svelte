<script lang="ts">
    import { onMount } from 'svelte';
    import { axisBottom, select } from 'd3';
  
    export let scale;
    export let transform = '';
    let g: SVGGElement;
  
    onMount(() => {
      select(g).call(axisBottom(scale));
    });
  </script>
  
  <g bind:this={g} transform={transform} />
  