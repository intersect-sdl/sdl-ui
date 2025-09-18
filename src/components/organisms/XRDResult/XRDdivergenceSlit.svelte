<script lang="ts">
	import { CXRDdivergenceSlit } from './XRDModel';  

    export let slit: CXRDdivergenceSlit;
</script>

<div class="column-2" >
    {#if 'xsi:type' in slit.attributes}
    <span>Type:</span><span>{slit.attributes['xsi:type']}</span>
    {/if}
    {#if 'id' in slit.attributes}
    <span>ID:</span><span>{slit.attributes['id']}</span>
    {/if}
    {#if 'name' in slit.attributes}
    <span>Name:</span><span>{slit.attributes['name']}</span>
    {/if}
</div>