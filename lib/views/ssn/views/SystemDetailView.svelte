<script lang="ts">

</script>

<div class="sdl-system-detail border rounded-md grid grid-cols-2">
    <div class="m-4">
      <label for="sys-name" class="block text-sm font-medium text-foreground mb-1">System Name</label>
      <input id="sys-name" type="text" placeholder="System Name" bind:value={sys.name} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
    <div class="m-4">
      <label for="sys-type" class="block text-sm font-medium text-foreground mb-1">System Type</label>
      <input
        id="sys-type"
        type="text"
        placeholder="System Type (e.g. Microscope)"
        bind:value={sys.type}
        class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none"
        list={`type-options-${i}`}
      />
      <datalist id={`type-options-${i}`}>
        {#each systemTypes[i] || [] as option}
          <option value={option} />
        {/each}
      </datalist>
    </div>
    <div class="m-4 col-span-2" >
      <label for="sys-description" class="block text-sm font-medium text-foreground mb-1">Description</label>
      <textarea id="sys-description" rows={4} placeholder="Description" bind:value={sys.description} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none resize-y"></textarea>
    </div>
    <div class="m-4">
      <label class="block text-sm font-medium text-foreground mb-1">Manufacturer</label>
      <input type="text" placeholder="Manufacturer" bind:value={sys.manufacturer} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
    <div class="m-4" >
      <label class="block text-sm font-medium text-foreground mb-1">Model</label>
      <input type="text" placeholder="Model" bind:value={sys.model} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
    <div class="m-4" >
      <label class="block text-sm font-medium text-foreground mb-1">Software Version</label>
      <input type="text" placeholder="Software Version" bind:value={sys.softwareVersion} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
    <div class="m-4" >
      <label class="block text-sm font-medium text-foreground mb-1">Observed Property</label>
      <input type="text" placeholder="Observed Property" bind:value={sys.observedProperty} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
    <div class="m-4" >
      <label class="block text-sm font-medium text-foreground mb-1">Output Format</label>
      <input
        type="text"
        placeholder="Output Format (e.g., XRDML, TIFF)"
        bind:value={sys.outputFormat}
        class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none"
        oninput={(e) => fetchSuggestions("outputFormat", (e.target as HTMLInputElement).value, i)}
        list={`format-options-${i}`}
      />
      <datalist id={`format-options-${i}`}>
        {#each outputFormats[i] || [] as format}
          <option value={format} />
        {/each}
      </datalist>
    </div>
    <div class="m-4" >
      <label class="block text-sm font-medium text-foreground mb-1">Input Types</label>
      <input type="text" placeholder="Input Types (comma-separated)" bind:value={sys.inputTypes} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
    </div>
  </div>
