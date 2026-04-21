<script lang="ts">
  import { DataService } from "@sdl/rdf/vocab/dcat";
  import * as Card from "$lib/components/ui/card";
  import { Badge } from "$lib/components/ui/badge";

  let { service }: { service: DataService[] } = $props();
</script>

<section aria-labelledby="services-heading" class="space-y-3">
  <header class="flex items-center justify-between gap-2">
    <h3 id="services-heading" class="text-lg font-semibold">Services</h3>
    <Badge variant="outline" class="font-mono text-xs">dcat:service</Badge>
  </header>

  {#if service && service.length > 0}
    <ul role="list" class="grid gap-3 sm:grid-cols-2">
      {#each service as item (item.uri ?? item.title)}
        <li>
          <Card.Root class="hover:bg-accent focus-within:ring-ring focus-within:ring-2 focus-within:ring-offset-2 transition-colors">
            <Card.Content class="p-4">
              <a href={item.getLink()} class="block min-h-11 focus:outline-none">
                <span property="dct:title" class="font-medium">{item.title}</span>
              </a>
            </Card.Content>
          </Card.Root>
        </li>
      {/each}
    </ul>
  {:else}
    <p role="status" class="text-muted-foreground text-sm">No services.</p>
  {/if}
</section>
