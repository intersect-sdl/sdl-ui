<script lang="ts">
  /**
   * `SystemBrowser` — two-pane SSN/SOSA browser.
   *
   * Replaces the legacy DCAT-shaped stub. The component takes an
   * `IndexedFormula` graph plus a list of root system / platform URIs
   * and renders:
   *
   * - **Left pane** — a `TreeView` showing the `ssn:hasSubSystem` /
   *   `ssn:hasSubPlatform` / `sosa:hosts` hierarchy. Each node carries
   *   its `rdf:type` so an icon snippet can switch on it.
   * - **Right pane** — the appropriate detail view for the selected
   *   node's `rdf:type` (`SystemDetailView`, `PlatformDetailView`,
   *   `SensorDetailView`).
   *
   * Per the [sensors-and-systems UX spec §3](../../../../planning/designs/ux/sensors-and-systems.md#3-system-browser),
   * a recent-observations strip and "+ Register" affordance are
   * planned additions; this commit ships the tree + detail core.
   */
  import "$lib/components.css";
  import type { IndexedFormula } from "rdflib";
  import { Namespace, sym } from "rdflib";
  import Network from "lucide-svelte/icons/network";
  import Cpu from "lucide-svelte/icons/cpu";
  import Server from "lucide-svelte/icons/server";
  import Box from "lucide-svelte/icons/box";
  import MapPin from "lucide-svelte/icons/map-pin";
  import ListChecks from "lucide-svelte/icons/list-checks";
  import Gauge from "lucide-svelte/icons/gauge";
  import Rocket from "lucide-svelte/icons/rocket";

  import { TreeView, type TreeViewNode } from "$lib/components/ui/tree-view";
  import {
    SOSAFeatureOfInterest,
    SOSAObservableProperty,
    SOSAPlatform,
    SOSAProcedure,
    SOSASensor,
    SSNDeployment,
    SSNSystem,
  } from "@sdl/rdf/vocab/ssn";

  import SystemDetailView from "./SystemDetailView.svelte";
  import PlatformDetailView from "./PlatformDetailView.svelte";
  import SensorDetailView from "./SensorDetailView.svelte";
  import FeatureOfInterestDetailView from "./FeatureOfInterestDetailView.svelte";
  import ProcedureDetailView from "./ProcedureDetailView.svelte";
  import ObservablePropertyDetailView from "./ObservablePropertyDetailView.svelte";
  import DeploymentDetailView from "./DeploymentDetailView.svelte";

  const RDF = Namespace("http://www.w3.org/1999/02/22-rdf-syntax-ns#");
  const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");
  const DCT = Namespace("http://purl.org/dc/terms/");
  const SSN = Namespace("http://www.w3.org/ns/ssn/");
  const SOSA = Namespace("http://www.w3.org/ns/sosa/");

  type Props = {
    /** RDF store containing the system / platform / sensor triples. */
    graph: IndexedFormula;
    /** Root URIs to seed the tree. */
    roots: string[];
  };

  let { graph, roots }: Props = $props();

  type Kind =
    | "system"
    | "platform"
    | "sensor"
    | "feature"
    | "procedure"
    | "observableProperty"
    | "deployment"
    | "other";

  function kindOf(uri: string): Kind {
    const types = graph
      .each(sym(uri), RDF("type"), null)
      .map((t) => t.value);
    if (types.includes(SSN("System").value)) return "system";
    if (types.includes(SOSA("Platform").value)) return "platform";
    if (types.includes(SOSA("Sensor").value) || types.includes(SSN("Sensor").value))
      return "sensor";
    if (types.includes(SOSA("FeatureOfInterest").value)) return "feature";
    if (types.includes(SOSA("Procedure").value)) return "procedure";
    if (types.includes(SOSA("ObservableProperty").value)) return "observableProperty";
    if (types.includes(SSN("Deployment").value)) return "deployment";
    return "other";
  }

  function labelOf(uri: string): string {
    const lit =
      graph.any(sym(uri), RDFS("label"), null) ??
      graph.any(sym(uri), DCT("title"), null);
    if (lit) return lit.value;
    // Fallback to the trailing fragment / last path segment.
    const tail = uri.split(/[#/]/).filter(Boolean).pop();
    return tail ?? uri;
  }

  function childrenOf(uri: string): string[] {
    const subj = sym(uri);
    const out = new Set<string>();
    for (const pred of [
      SSN("hasSubSystem"),
      SSN("hasSubPlatform"),
      SOSA("hosts"),
      SSN("hasDeployment"),
    ]) {
      for (const o of graph.each(subj, pred, null)) {
        out.add(o.value);
      }
    }
    return [...out];
  }

  function buildNode(uri: string, seen: Set<string>): TreeViewNode {
    if (seen.has(uri)) {
      return { id: uri, label: labelOf(uri), kind: kindOf(uri) };
    }
    const next = new Set(seen);
    next.add(uri);
    const children = childrenOf(uri).map((c) => buildNode(c, next));
    return {
      id: uri,
      label: labelOf(uri),
      kind: kindOf(uri),
      children: children.length > 0 ? children : undefined,
    };
  }

  const nodes = $derived(roots.map((r) => buildNode(r, new Set())));

  let selectedId = $state<string | undefined>(roots[0]);
  const selectedNode = $derived.by(() => {
    if (!selectedId) return undefined;
    return { id: selectedId, kind: kindOf(selectedId), label: labelOf(selectedId) };
  });

  function handleSelect(node: TreeViewNode) {
    selectedId = node.id;
  }
</script>

<div class="grid grid-cols-1 gap-4 md:grid-cols-[18rem_1fr]">
  <aside class="rounded-md border bg-card p-2">
    <TreeView
      nodes={nodes}
      selectedId={selectedId}
      onSelect={handleSelect}
      aria-label="System tree"
    >
      {#snippet icon(node)}
        {#if node.kind === "system"}
          <Network class="h-4 w-4" aria-label="System" />
        {:else if node.kind === "platform"}
          <Server class="h-4 w-4" aria-label="Platform" />
        {:else if node.kind === "sensor"}
          <Cpu class="h-4 w-4" aria-label="Sensor" />
        {:else if node.kind === "feature"}
          <MapPin class="h-4 w-4" aria-label="Feature of interest" />
        {:else if node.kind === "procedure"}
          <ListChecks class="h-4 w-4" aria-label="Procedure" />
        {:else if node.kind === "observableProperty"}
          <Gauge class="h-4 w-4" aria-label="Observable property" />
        {:else if node.kind === "deployment"}
          <Rocket class="h-4 w-4" aria-label="Deployment" />
        {:else}
          <Box class="h-4 w-4" aria-label="Resource" />
        {/if}
      {/snippet}
    </TreeView>
  </aside>

  <section class="min-w-0" aria-label="Selected resource detail">
    {#if selectedNode}
      {#if selectedNode.kind === "system"}
        <SystemDetailView system={new SSNSystem(selectedNode.id, graph)} />
      {:else if selectedNode.kind === "platform"}
        <PlatformDetailView platform={new SOSAPlatform(selectedNode.id, graph)} />
      {:else if selectedNode.kind === "sensor"}
        <SensorDetailView sensor={new SOSASensor(selectedNode.id, graph)} />
      {:else if selectedNode.kind === "feature"}
        <FeatureOfInterestDetailView
          feature={new SOSAFeatureOfInterest(selectedNode.id, graph)}
        />
      {:else if selectedNode.kind === "procedure"}
        <ProcedureDetailView procedure={new SOSAProcedure(selectedNode.id, graph)} />
      {:else if selectedNode.kind === "observableProperty"}
        <ObservablePropertyDetailView
          property={new SOSAObservableProperty(selectedNode.id, graph)}
        />
      {:else if selectedNode.kind === "deployment"}
        <DeploymentDetailView deployment={new SSNDeployment(selectedNode.id, graph)} />
      {:else}
        <p class="rounded-md border border-dashed p-6 text-sm text-muted-foreground">
          No detail view registered for this resource type yet.
        </p>
      {/if}
    {:else}
      <p class="rounded-md border border-dashed p-6 text-sm text-muted-foreground">
        Select a node from the tree to see details.
      </p>
    {/if}
  </section>
</div>
