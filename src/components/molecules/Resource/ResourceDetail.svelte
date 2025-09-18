<script lang="ts">
    export let resource: any;
  </script>
  
  <div class="p-4 space-y-2">
    {#each Object.entries(resource) as [key, value]}
      {#if !key.startsWith("@")}  
        <div>
          <dt class="font-semibold">{key}</dt>
          <dd>
            {#if Array.isArray(value)}
              <ul class="list-disc pl-5">
                {#each value as item}
                  <li>{typeof item === "object" ? item["@id"] || JSON.stringify(item) : item}</li>
                {/each}
              </ul>
            {:else}
              {typeof value === "object" ? value["@id"] || JSON.stringify(value) : value}
            {/if}
          </dd>
        </div>
      {/if}
    {/each}
  </div>