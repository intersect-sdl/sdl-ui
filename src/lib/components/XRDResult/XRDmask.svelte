<script lang="ts">
	import { CXRDmask } from './XRDModel';  

    export let mask: CXRDmask;
</script>

<div class="column-2" >
    {#if 'id' in mask.attributes}
    <span>ID:</span><span>{mask.attributes['id']}</span>
    {/if}
    {#if 'name' in mask.attributes}
    <span>Name:</span><span>{mask.attributes['name']}</span>
    {/if}
    {#if 'unit' in mask.width[0].attributes }
    <span>Width:</span><span>{mask.width[0].value} {mask.width[0].attributes['unit']}</span>
    {/if}
</div>