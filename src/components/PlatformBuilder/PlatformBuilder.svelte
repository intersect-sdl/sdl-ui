<script lang="ts">
    import { onMount } from 'svelte';
    import { writable } from 'svelte/store';
  
    const platform = writable({
      name: '',
      description: '',
      iri: '',
      organization: '',
      location: '',
      purpose: ''
    });
  
    const systems = writable([
      {
        name: '',
        type: '',
        description: '',
        manufacturer: '',
        model: '',
        softwareVersion: '',
        iri: '',
        outputFormat: '',
        observedProperty: '',
        inputTypes: ['']
      }
    ]);
  
    let systemTypes: Record<number, string[]> = {};
    let outputFormats: Record<number, string[]> = {};
  
    async function fetchSuggestions(field: string, query: string, index: number) {
      const results = await searchVocab(field, query);
      if (field === 'type') systemTypes[index] = results;
      if (field === 'outputFormat') outputFormats[index] = results;
    }
  
    function addSystem() {
      systems.update((s) => [
        ...s,
        {
          name: '',
          type: '',
          description: '',
          manufacturer: '',
          model: '',
          softwareVersion: '',
          iri: '',
          outputFormat: '',
          observedProperty: '',
          inputTypes: ['']
        }
      ]);
    }
  </script>
  
  <section class="p-6 space-y-8">
    <div>
      <h2 class="text-xl font-bold">Platform Metadata</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <input type="text" placeholder="Platform Name" bind:value={$platform.name} class="input" />
        <input type="text" placeholder="IRI (optional)" bind:value={$platform.iri} class="input" />
        <input type="text" placeholder="Organization" bind:value={$platform.organization} class="input" />
        <input type="text" placeholder="Location" bind:value={$platform.location} class="input" />
      </div>
      <textarea rows="4" placeholder="Description" bind:value={$platform.description} class="textarea"></textarea>
      <textarea rows="3" placeholder="Research Purpose" bind:value={$platform.purpose} class="textarea"></textarea>
    </div>
  
    <div>
      <h2 class="text-xl font-bold">Systems</h2>
      {#each $systems as sys, i}
        <div class="border p-4 rounded-md mb-6 space-y-4">
          <input type="text" placeholder="System Name" bind:value={sys.name} class="input" />
          <input 
            type="text"
            placeholder="System Type (e.g. Microscope)"
            bind:value={sys.type}
            class="input"
            on:input={(e) => fetchSuggestions('type', e.target.value, i)}
            list={`type-options-${i}`} />
          <datalist id={`type-options-${i}`}>
            {#each systemTypes[i] || [] as option}
              <option value={option} />
            {/each}
          </datalist>
          <textarea rows="2" placeholder="Description" bind:value={sys.description} class="textarea" />
          <input type="text" placeholder="Manufacturer" bind:value={sys.manufacturer} class="input" />
          <input type="text" placeholder="Model" bind:value={sys.model} class="input" />
          <input type="text" placeholder="Software Version" bind:value={sys.softwareVersion} class="input" />
          <input type="text" placeholder="IRI (optional)" bind:value={sys.iri} class="input" />
          <input type="text" placeholder="Observed Property" bind:value={sys.observedProperty} class="input" />
          <input 
            type="text" 
            placeholder="Output Format (e.g., XRDML, TIFF)" 
            bind:value={sys.outputFormat} 
            class="input"
            on:input={(e) => fetchSuggestions('outputFormat', e.target.value, i)}
            list={`format-options-${i}`} />
          <datalist id={`format-options-${i}`}>
            {#each outputFormats[i] || [] as format}
              <option value={format} />
            {/each}
          </datalist>
          <input type="text" placeholder="Input Types (comma-separated)" bind:value={sys.inputTypes} class="input" />
        </div>
      {/each}
      <button on:click={addSystem} class="btn">Add Another System</button>
    </div>
  </section>
  
  <style>
    .input {
      @apply w-full p-2 border border-gray-300 rounded-md;
    }
    .textarea {
      @apply w-full p-2 border border-gray-300 rounded-md;
    }
    .btn {
      @apply px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700;
    }
  </style>
  