<script lang="ts">
  /**
   * `DeploymentDetailView` — read-only detail for a `ssn:Deployment`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SSNDeployment` (label, comment, deployedSystem, startedAtTime,
   * endedAtTime). Available since `@sdl/rdf` 0.1.3.
   */
  import "$lib/components.css";
  import type { SSNDeployment } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
  } from "$lib/views/resource";

  let { deployment }: { deployment: SSNDeployment } = $props();

  type DeploymentFields = {
    label: unknown[];
    comment: unknown[];
    deployedSystem: string[];
    startedAtTime: string[];
    endedAtTime: string[];
  };
  const d = $derived(deployment as unknown as DeploymentFields);
</script>

<article typeof="ssn:Deployment" about={deployment.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="deployment-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="deployment-overview-heading">
        <PropertyDisplay key="label" value={d.label} hideEmpty />
        <PropertyDisplay key="comment" value={d.comment} hideEmpty />
        <PropertyDisplay key="deployedSystem" value={d.deployedSystem} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="lifecycle" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="deployment-lifecycle-heading" class="text-xl font-semibold">Lifecycle</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="deployment-lifecycle-heading">
        <PropertyDisplay key="startedAtTime" value={d.startedAtTime} />
        <PropertyDisplay key="endedAtTime" value={d.endedAtTime} />
      </PropertyList>
    </Card.Content>
  </Card.Root>
</article>
