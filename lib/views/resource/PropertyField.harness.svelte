<script lang="ts">
  import * as Card from "$lib/components/ui/card";

  import PropertyField from "./PropertyField.svelte";
  import PropertyForm from "./PropertyForm.svelte";
  import RdfModeProvider from "./RdfModeProvider.svelte";
  import type { RdfMode } from "./rdfMode";

  type Props = {
    mode?: RdfMode;
    /** Pre-fill values to demonstrate edit-existing flow. */
    seeded?: boolean;
    /** Show a top-level error to demonstrate the error region. */
    error?: string;
  };

  let { mode = "hover", seeded = false, error }: Props = $props();

  let title = $state(seeded ? "Example Dataset" : "");
  let titleAlt = $state<{ value: string; lang?: string }[]>(
    seeded
      ? [
          { value: "Example Dataset", lang: "en" },
          { value: "Jeu de données d'exemple", lang: "fr" },
        ]
      : [],
  );
  let description = $state(
    seeded ? "An example DCAT dataset used for Storybook demos." : "",
  );
  let landingPage = $state(seeded ? "https://example.org/datasets/demo" : "");
  let issued = $state(seeded ? "2026-04-21" : "");
  let keywords = $state<string[]>(seeded ? ["example", "storybook", "dcat"] : []);
  let isPublic = $state<boolean>(seeded);
  let titleError = $state<string | undefined>(undefined);
  let submittedPayload = $state<string | null>(null);

  function handleSubmit() {
    titleError = title.trim() === "" ? "Title is required." : undefined;
    if (titleError) return;
    submittedPayload = JSON.stringify(
      { title, titleAlt, description, landingPage, issued, keywords, isPublic },
      null,
      2,
    );
  }

  function handleCancel() {
    submittedPayload = null;
    titleError = undefined;
  }
</script>

<RdfModeProvider initial={mode}>
  <Card.Root class="max-w-2xl">
    <Card.Content class="pt-6">
      <PropertyForm
        title="Edit dataset metadata"
        description="Fields are bound via PropertyField; submit shows the captured payload."
        {error}
        onsubmit={handleSubmit}
        oncancel={handleCancel}
      >
        <PropertyField
          key="title"
          required
          bind:value={title}
          error={titleError}
        />
        <PropertyField
          key="title"
          label="Title (translations)"
          as="lang"
          multivalued
          bind:value={titleAlt}
        />
        <PropertyField
          key="description"
          multiline
          bind:value={description}
        />
        <PropertyField
          key="landingPage"
          bind:value={landingPage}
        />
        <PropertyField
          key="issued"
          bind:value={issued}
        />
        <PropertyField
          key="keyword"
          multivalued
          bind:value={keywords}
        />
        <PropertyField
          label="Public"
          predicate="dct:accessRights"
          as="boolean"
          bind:value={isPublic}
        />
      </PropertyForm>

      {#if submittedPayload}
        <pre class="mt-4 overflow-auto rounded-md bg-muted p-3 text-xs">{submittedPayload}</pre>
      {/if}
    </Card.Content>
  </Card.Root>
</RdfModeProvider>
