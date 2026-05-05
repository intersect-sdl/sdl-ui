<script lang="ts">
  import { Card, CardContent, CardHeader } from "$lib/components/ui/card";

  import ResourcePicker, {
    type ResourceOption,
    type ResourceQuery,
  } from "./ResourcePicker.svelte";

  type Mode = "default" | "loading" | "empty" | "error" | "dense";

  type Props = {
    mode?: Mode;
    /** Pre-selected option (renders before any query runs). */
    seeded?: boolean;
  };

  let { mode = "default", seeded = false }: Props = $props();

  const corpus: ResourceOption[] = [
    {
      iri: "https://example.org/services/minio",
      label: "MinIO bucket service",
      description: "S3-compatible object storage",
      typeHint: "dcat:DataService",
    },
    {
      iri: "https://example.org/services/fuseki",
      label: "Apache Jena Fuseki",
      description: "SPARQL 1.1 endpoint",
      typeHint: "dcat:DataService",
    },
    {
      iri: "https://example.org/services/rabbitmq",
      label: "RabbitMQ broker",
      description: "AMQP / MQTT message broker",
      typeHint: "dcat:DataService",
    },
  ];

  const dense: ResourceOption[] = Array.from({ length: 200 }, (_, i) => ({
    iri: `https://example.org/sensors/${i + 1}`,
    label: `Sensor #${(i + 1).toString().padStart(3, "0")}`,
    description: i % 2 === 0 ? "Air-quality probe" : "Soil-moisture probe",
    typeHint: "sosa:Sensor",
  }));

  const query: ResourceQuery = async (search) => {
    if (mode === "loading") {
      // Never resolves — demonstrates the loading state.
      return new Promise(() => {});
    }
    if (mode === "error") throw new Error("Backend unavailable.");
    const source = mode === "dense" ? dense : mode === "empty" ? [] : corpus;
    const term = search.trim().toLowerCase();
    if (!term) return source;
    return source.filter(
      (o) =>
        o.label.toLowerCase().includes(term) ||
        o.description?.toLowerCase().includes(term),
    );
  };

  let value = $state<string | undefined>(seeded ? corpus[0].iri : undefined);
  let selected = $state<ResourceOption | undefined>(
    seeded ? corpus[0] : undefined,
  );
</script>

<Card class="max-w-md">
  <CardHeader>
    <h2 class="text-base font-semibold">Pick a data service</h2>
  </CardHeader>
  <CardContent class="flex flex-col gap-3">
    <ResourcePicker
      bind:value
      bind:selected
      {query}
      placeholder="Select a service…"
      searchPlaceholder="Search services…"
    />
    <p class="text-xs text-muted-foreground">
      Selected IRI: <code>{value ?? "—"}</code>
    </p>
  </CardContent>
</Card>
