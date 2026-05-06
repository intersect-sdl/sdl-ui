<script lang="ts">
  /**
   * `SystemDetailView` — read-only detail for an `ssn:System`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SSNSystem` (label, comment, hasSubSystem, hosts, hasDeployment,
   * implements). Available since `@sdl/rdf` 0.1.2.
   */
  import "$lib/components.css";
  import type { SSNSystem } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { system }: { system: SSNSystem } = $props();

  // SSNSystem exposes these fields as `defineRDFProperty`-backed
  // accessors returning `string[]` (or `LangValue[]` for label /
  // comment). The cast to a structural type lets PropertyDisplay
  // consume them directly without per-field getters.
  type SystemFields = {
    label: unknown[];
    comment: unknown[];
    hasSubSystem: string[];
    hosts: string[];
    hasDeployment: string[];
    implements: string[];
  };
  const s = $derived(system as unknown as SystemFields);
</script>

<article typeof="ssn:System" about={system.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="system-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="system-overview-heading">
        <PropertyDisplay key="label" value={s.label} hideEmpty />
        <PropertyDisplay key="comment" value={s.comment} hideEmpty />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="composition" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="system-composition-heading" class="text-xl font-semibold">Composition</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="system-composition-heading">
        <PropertyDisplay key="hasSubSystem" value={s.hasSubSystem} />
        <PropertyDisplay key="hosts" value={s.hosts} />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="deployments" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="system-deployments-heading" class="text-xl font-semibold">Deployments</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="system-deployments-heading">
        <PropertyDisplay key="hasDeployment" value={s.hasDeployment} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="implements" value={s.implements} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
