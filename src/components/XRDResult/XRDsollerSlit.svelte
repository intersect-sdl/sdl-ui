<script lang="ts">
	import { CXRDsollerSlit } from './XRDModel';  

    export let sollerSlit: CXRDsollerSlit;
</script>

<div class="column-2 p-1" >
    {#if 'id' in sollerSlit.attributes}
    <span>ID:</span><span>{sollerSlit.attributes['id']}</span>
    {/if}
    {#if 'name' in sollerSlit.attributes}
    <span>Name:</span><span>{sollerSlit.attributes['name']}</span>
    {/if}
    {#if 'xsi:type' in sollerSlit.attributes}
    <span>Status:</span><span>{sollerSlit.attributes['xsi:type']}</span>
    {/if}
    {#if 'unit' in sollerSlit.opening[0].attributes}
    <span>opening:</span><span>{sollerSlit.opening[0].value} {sollerSlit.opening[0].attributes.unit}</span>
    {/if}
</div>