<script lang="ts">
  /**
   * `ProcedureDetailView` — read-only detail for a `sosa:Procedure`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SOSAProcedure` (label, comment, source). Available since
   * `@sdl/rdf` 0.1.3.
   */
  import "$lib/components.css";
  import type { SOSAProcedure } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
  } from "$lib/views/resource";

  let { procedure }: { procedure: SOSAProcedure } = $props();

  type ProcedureFields = {
    label: unknown[];
    comment: unknown[];
    source: string[];
  };
  const p = $derived(procedure as unknown as ProcedureFields);
</script>

<article typeof="sosa:Procedure" about={procedure.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="procedure-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="procedure-overview-heading">
        <PropertyDisplay key="label" value={p.label} hideEmpty />
        <PropertyDisplay key="comment" value={p.comment} hideEmpty />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="source" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="procedure-source-heading" class="text-xl font-semibold">Source</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="procedure-source-heading">
        <PropertyDisplay key="source" value={p.source} />
      </PropertyList>
    </Card.Content>
  </Card.Root>
</article>
