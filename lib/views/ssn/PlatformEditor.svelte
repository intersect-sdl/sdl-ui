<script lang="ts">
  //import { onMount } from "svelte";
  //import { writable } from "svelte/store";
  //import type { AnyARecord } from "dns";

  import ResourceHeader from '$lib/views/resource/ResourceHeader.svelte';
  import ResourceDetail from '$lib/views/resource/ResourceDetail.svelte';
  import { Input } from '$lib/components/ui/input';

  let {
    platform = {
      title: '',
      label: '',
      uri: '',
      type: [],
      name: '',
      description: '',
      organization: '',
      location: '',
      purpose: ''
    },
    systems = $bindable()
  }: { platform?: any, systems: any[] } = $props();

  // const platform = writable({
  //   name: "",
  //   description: "",
  //   iri: "",
  //   organization: "",
  //   location: "",
  //   purpose: "",
  // });

  // const systems = writable([
  //   {
  //     name: "",
  //     type: "",
  //     description: "",
  //     manufacturer: "",
  //     model: "",
  //     softwareVersion: "",
  //     iri: "",
  //     outputFormat: "",
  //     observedProperty: "",
  //     inputTypes: [""],
  //   },
  // ]);

  let systemTypes: Record<number, string[]> = {};
  let outputFormats: Record<number, string[]> = {};

  async function fetchSuggestions(field: string, query: string, index: number) {
    const results = await searchVocab(field, query);
    if (field === "type") systemTypes[index] = results;
    if (field === "outputFormat") outputFormats[index] = results;
  }

  function addSystem() {
    systems.push({
        name: "",
        type: "",
        description: "",
        manufacturer: "",
        model: "",
        softwareVersion: "",
        iri: "",
        outputFormat: "",
        observedProperty: "",
        inputTypes: [""],
    })
    systems = systems 
  }
</script>

<section class="m-4 p-4 space-y-8 platform-builder" id="platform-builder">
  <ResourceHeader resource={platform} />

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
    <div>
      <h2 class="font-semibold text-lg mb-2">Details</h2>
      <ResourceDetail resource={platform} />
    </div>
  </div>
  <div>
    <h2 class="text-xl font-bold">Platform Metadata</h2>
    <div class="grid gap-4 md:grid-cols-3">
      <div>
        <label for="platform-name" class="block text-sm font-medium text-foreground mb-1">Platform Name:</label>
        <input id="platform-name" type="text" placeholder="Title" bind:value={platform.name} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none" />
      </div>
      <div>
        <label for="platform-name" class="block text-sm font-medium text-foreground mb-1">Organization:</label>
        <Input type="text" placeholder="Organization" bind:value={platform.organization} class="border input" />
      </div>
      <div>
        <label for="platform-name" class="block text-sm font-medium text-foreground mb-1">Location:</label>
        <Input type="text" placeholder="Location" bind:value={platform.location} class="border input" />
      </div>
      <div class="col-span-3">
        <label class="block text-sm font-medium text-foreground mb-1">Description</label>
        <textarea rows="3" placeholder="Description" bind:value={platform.description} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none resize-y"></textarea>
      </div>
      <div class="col-span-3">
        <label class="block text-sm font-medium text-foreground mb-1">Research Purpose</label>
        <textarea rows="3" placeholder="Research Purpose" bind:value={platform.purpose} class="block w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:ring-2 focus:ring-ring/20 focus:outline-none resize-y"></textarea>
      </div>
    </div>
  </div>

  <div>
    <h2 class="text-xl font-bold">Systems</h2>
    <button type="button" onclick={addSystem} class="inline-flex items-center rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Add Another System</button>
  </div>
</section>

<style>
</style>
