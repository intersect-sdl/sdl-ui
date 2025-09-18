<script lang="ts">
  export let resources: any[] = [];
  export let labelProp = "rdfs:label";
  export let hrefBase = "";
</script>

<ul class="divide-y">
  {#each resources as res}
    <li class="p-2 hover:bg-gray-100">
      <a href={`${hrefBase}/${encodeURIComponent(res["@id"])}`} class="block">
        <div class="font-medium">{res[labelProp] || res["@id"]}</div>
        <div class="text-sm text-gray-500">{res["@type"]}</div>
      </a>
    </li>
  {/each}
</ul>
