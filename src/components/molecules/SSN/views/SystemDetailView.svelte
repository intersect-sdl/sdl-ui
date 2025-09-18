<script lang="ts">

</script>

<div class="sdl-system-detail border rounded-md grid grid-cols-2">
    <div class="m-4">
      <Label for="sys-name">System Name</Label>
      <Input id="sys-name" type="text" placeholder="System Name" bind:value={sys.name} class="border input" />
    </div>
    <div class="m-4">
      <Label for="sys-type">System Type</Label>
      <Input
        id="sys-type"
        type="text"
        placeholder="System Type (e.g. Microscope)"
        bind:value={sys.type}
        class="border input"
        list={`type-options-${i}`}
      />
      <datalist id={`type-options-${i}`}>
        {#each systemTypes[i] || [] as option}
          <option value={option} />
        {/each}
      </datalist>
    </div>
    <div class="m-4 col-span-2" >
      <Label for="sys-description">Description</Label>
      <Textarea id="sys-description" rows={4} placeholder="Description" bind:value={sys.description} class="border textarea" />
    </div>
    <div class="m-4">
      <Label>Manufacturer</Label>
      <Input type="text" placeholder="Manufacturer" bind:value={sys.manufacturer} class="border input" />
    </div>
    <div class="m-4" >
      <Label>Model</Label>
      <Input type="text" placeholder="Model" bind:value={sys.model} class="border input" />
    </div>
    <div class="m-4" >
      <Label>Software Version</Label>
      <Input type="text" placeholder="Software Version" bind:value={sys.softwareVersion} class="border input" />
    </div>
    <div class="m-4" >
      <Label>Observed Property</Label>
      <Input type="text" placeholder="Observed Property" bind:value={sys.observedProperty} class="border input" />
    </div>
    <div class="m-4" >
      <Label>Output Format</Label>
      <Input
        type="text"
        placeholder="Output Format (e.g., XRDML, TIFF)"
        bind:value={sys.outputFormat}
        class="border input"
        on:input={(e) => fetchSuggestions("outputFormat", e.target.value, i)}
        list={`format-options-${i}`}
      />
      <datalist id={`format-options-${i}`}>
        {#each outputFormats[i] || [] as format}
          <option value={format} />
        {/each}
      </datalist>
    </div>
    <div class="m-4" >
      <Label>Input Types</Label>
      <Input type="text" placeholder="Input Types (comma-separated)" bind:value={sys.inputTypes} class="border input" />
    </div>
  </div>