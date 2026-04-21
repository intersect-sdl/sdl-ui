<script lang="ts">
  import { createEventDispatcher } from "svelte";
  const dispatch = createEventDispatcher();

  export let resource: any = {};
  export let fields: string[] = [];

  function updateField(key: string, value: string) {
    resource[key] = value;
    dispatch("update", { resource });
  }

  function submit() {
    dispatch("submit", { resource });
  }
</script>

<form class="space-y-4" on:submit|preventDefault={submit}>
  {#each fields as field}
    <div>
      <label class="block text-sm font-medium">{field}</label>
      <input class="w-full px-2 py-1 border rounded" type="text" bind:value={resource[field]} on:input={(e) => updateField(field, e.target.value)} />
    </div>
  {/each}
  <button class="px-4 py-2 mt-2 text-white bg-blue-600 rounded" type="submit"> Save </button>
</form>
