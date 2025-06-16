<script lang="ts">

</script>

<div class="sdl-platform-item">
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
    </div>
  </div>