<script lang="ts">
    import { Catalog as DCATCatalog } from "@sdl/rdf/vocab/dcat";
    import path from 'path';
    let { catalog = $bindable() }: { catalog: DCATCatalog } = $props();
</script>

<div>
    <a href={catalog.getLink()}><span property="dct:title">{catalog.title}</span></a>
</div>
  
<style>
</style>
  