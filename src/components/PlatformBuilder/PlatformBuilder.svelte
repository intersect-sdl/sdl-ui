<script lang="ts">
  //import { onMount } from "svelte";
  //import { writable } from "svelte/store";
  import { Button, Label, Input, Textarea } from 'flowbite-svelte'
  //import type { AnyARecord } from "dns";

  import ResourceHeader from '$lib/components/Resource/ResourceHeader.svelte';
  import ResourceDetail from '$lib/components/Resource/ResourceDetail.svelte';

  let { platform, systems = $bindable() }: { platform: any, systems: any[] } = $props();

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
        <Label for="platform-name">Platform Name:</Label>
        <Input id="platform-name" type="text" placeholder="Title" bind:value={platform.name} class="border input" />
      </div>
      <div>
        <Label for="platform-name">Organization:</Label>
        <Input type="text" placeholder="Organization" bind:value={platform.organization} class="border input" />
      </div>
      <div>
        <Label for="platform-name">Location:</Label>
        <Input type="text" placeholder="Location" bind:value={platform.location} class="border input" />
      </div>
      <div class="col-span-3">
        <Label>Description</Label>
        <Textarea rows={3} placeholder="Description" bind:value={platform.description} class="border col-span-3 textarea"></Textarea>
      </div>
      <div class="col-span-3">
        <Label>Research Purpose</Label>
        <Textarea rows={3} placeholder="Research Purpose" bind:value={platform.purpose} class="border col-span-3 textarea"></Textarea>
      </div>
    </div>
  </div>

  <div>
    <h2 class="text-xl font-bold">Systems</h2>
    {#each systems as sys, i}
      
    {/each}
    <Button on:click={addSystem} class="btn">Add Another System</Button>
  </div>
</section>

<style>
</style>
