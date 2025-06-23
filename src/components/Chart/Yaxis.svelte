<script lang="ts">
    import { onMount } from 'svelte';
    import { axisLeft, select } from 'd3';
  
    export let scale;
    export let transform = '';
    let g: SVGGElement;
  
    onMount(() => {
      select(g).call(axisLeft(scale));
    });
  </script>
  
  <g bind:this={g} transform={transform} />
  