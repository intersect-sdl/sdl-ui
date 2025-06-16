<script lang="ts">
    import { Dataset } from "@sdl/rdf/vocab/dcat";
    let { dataset = $bindable() }: { dataset: Dataset } = $props();
</script>

<div>
    <a href={dataset.getLink()}><span property="dct:title">{dataset.title}</span></a>
</div>
  
<style>
</style>
  