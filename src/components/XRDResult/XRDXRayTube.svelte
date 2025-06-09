<script lang="ts">
    import { CXRDXRayTube } from './XRDModel';

    export let data: CXRDXRayTube;
</script>

<div>
    <div class="m-1 border-2 p-1">
        {#if data.tension[0] && data.tension[0].attributes }
		<p><span>Tension:</span>{data.tension[0].value} {data.tension[0].attributes.unit}</p>
        {/if}
	</div>
    <div class="m-1 border-2 p-1">
        {#if data.current}
		<p><span>Current:</span>{data.current[0].value} {data.current[0].attributes.unit}</p>
        {/if}
	</div>
    <div class="m-1 border-2 p-1">
		<p><span>Anode Material:</span>{data.anodeMaterial}</p>
	</div>
</div>