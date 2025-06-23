<script lang="ts">
    import { onMount } from 'svelte';
    import { fetchResource } from '$lib/utils/rdf';
    import ResourceHeader from '$lib/components/ResourceHeader.svelte';
    import ResourceGraph from '$lib/components/GraphContextViewer.svelte';
  
    export let sensorUri: string;
    let sensor: any = null;
  
    onMount(async () => {
      sensor = await fetchResource(sensorUri);
    });
  </script>
  
  {#if sensor}
    <ResourceHeader resource={sensor} />
    <h2>Type: {sensor['@type']}</h2>
    <p>Label: {sensor['rdfs:label']}</p>
    <p>Made Observations: {sensor['sosa:madeObservation']?.length || 0}</p>
    <ResourceGraph resource={sensor} />
  {:else}
    <p>Loading...</p>
  {/if}