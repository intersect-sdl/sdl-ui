<script lang="ts">
	import { CXRDantiScatterSlit } from './XRDModel';  

    export let scatterSlit: CXRDantiScatterSlit;
</script>

<div class="column-2" >
    <span>Type:</span><span>{scatterSlit.attributes['xsi:type']}</span>
    <span>ID:</span><span>{scatterSlit.attributes['id']}</span>
    <span>Name:</span><span>{scatterSlit.attributes['name']}</span>
    <span>Height:</span><span>{scatterSlit.height[0].value} {scatterSlit.height[0].attributes.unit}</span>
</div>