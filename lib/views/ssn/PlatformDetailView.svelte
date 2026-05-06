<script lang="ts">
  /**
   * `PlatformDetailView` — read-only detail for an `sosa:Platform`.
   *
   * Reads fields via the `defineRDFProperty`-backed accessors on
   * `SOSAPlatform` (label, comment, hosts, hasSubPlatform,
   * isSubPlatformOf). Available since `@sdl/rdf` 0.1.2.
   */
  import "$lib/components.css";
  import type { SOSAPlatform } from "@sdl/rdf/vocab/ssn";

  import * as Card from "$lib/components/ui/card";

  import {
    PropertyDisplay,
    PropertyList,
    RareProperties,
  } from "$lib/views/resource";

  let { platform }: { platform: SOSAPlatform } = $props();

  type PlatformFields = {
    label: unknown[];
    comment: unknown[];
    hosts: string[];
    hasSubPlatform: string[];
    isSubPlatformOf: string[];
  };
  const p = $derived(platform as unknown as PlatformFields);
</script>

<article typeof="sosa:Platform" about={platform.uri} class="space-y-6">
  <Card.Root id="overview" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="platform-overview-heading" class="text-xl font-semibold">Overview</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="platform-overview-heading">
        <PropertyDisplay key="label" value={p.label} hideEmpty />
        <PropertyDisplay key="comment" value={p.comment} hideEmpty />
      </PropertyList>
    </Card.Content>
  </Card.Root>

  <Card.Root id="hosted" tabindex="-1" class="scroll-mt-24 focus:outline-none">
    <Card.Header>
      <h2 id="platform-hosted-heading" class="text-xl font-semibold">Hosted</h2>
    </Card.Header>
    <Card.Content>
      <PropertyList aria-labelledby="platform-hosted-heading">
        <PropertyDisplay key="hosts" value={p.hosts} />
        <PropertyDisplay key="hasSubPlatform" value={p.hasSubPlatform} />
      </PropertyList>
      <RareProperties title="More details">
        <PropertyDisplay key="isSubPlatformOf" value={p.isSubPlatformOf} hideEmpty />
      </RareProperties>
    </Card.Content>
  </Card.Root>
</article>
