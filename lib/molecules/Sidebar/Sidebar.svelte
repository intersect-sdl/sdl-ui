<script lang="ts">
  import "$lib/components.css";
  import type { Snippet } from "svelte";
  import type { PageMeta } from "@sdl/doc-gen";

  import NavGroup from "./NavGroup.svelte";

  interface Props {
    logo?: string;
    controls?: Snippet<[any]>;
    navItems?: string[];
    footerContent?: string;
    class?: string;
    position?: "left" | "right";
  }

  let {
    logo = "Logo",
    controls = null,
    navItems = [{
      id: "e04906c9-3790-497f-850e-bba1a730097e",
      title: "Documentation",
      slug: "docs",
      children: [
        {
          title: "Semantic Content Blocks",
          description: "Learn how to create, edit, and annotate semantic blocks within the SDL platform.",
          author: "SDL Team",
          date: "2025-06-25",
          published: true,
          slug: "user/semantic_editing",
          uuid: undefined,
        },
        {
          id: "d23e7492-469b-4fa5-bbde-e3f320c6a62c",
          title: "Scientific Data Layer — User FAQ",
          author: "SDL Team",
          tags: [Array],
          version: 1,
          slug: "user/user_faq",
          uuid: undefined,
        },
        {
          id: "709d8328-5fe5-4c21-9032-7c75536d4576",
          title: "User Guide",
          description: "A comprehensive guide for users to navigate and utilize the Scientific Data Layer (SDL) platform.",
          author: "SDL Team",
          date: "2025-06-25",
          published: true,
          slug: "user/user_guide",
          uuid: undefined,
        },
        {
          title: "Workspaces & Navigation",
          id: "345d45b3-b503-46a9-95bc-3e0c2549e4c5",
          description: "An overview of SDL workspaces and how to navigate the platform efficiently.",
          author: "SDL Team",
          date: "2025-06-25",
          published: true,
          slug: "user/workspaces_navigation",
          uuid: undefined,
        },

        {
          id: "66591140-6658-44cb-9e85-7db52399870d",
          title: "API Reference",
          description: "Endpoints and usage examples for the Scientific Data Layer (SDL) APIs.",
          author: "SDL Team",
          date: "2025-06-25",
          published: true,
          slug: "developer/api",
          uuid: undefined,
        },
        {
          title: "Documentation Style Guide",
          slug: "developer/contributing_docs",
          uuid: undefined,
        },
        {
          id: "c631121d-7b2a-43b9-b8a1-5ea0a524ff63",
          title: "Deployment Guide",
          published: true,
          slug: "developer/deployment",
          uuid: undefined,
        },
        {
          id: "6e85870a-4b0e-4c75-83cd-5cd4c7a82648",
          title: "New Platform Survey",
          published: true,
          slug: "surveys/platform_survey",
          uuid: undefined,
        },
        {
          id: "42acb7b9-8e81-42ac-a9c1-ed092de04a8e",
          title: "Architecture Overview",
          description: "An overview of the Scientific Data Layer (SDL) architecture, including frontend and backend components.",
          slug: "architecture",
          uuid: undefined,
          open: true,
          children: [
            {
              id: "7cf5b663-6761-444f-873c-33f89554634c",
              title: "Backend Architecture",
              slug: "architecture/backend_architecture",
              uuid: undefined,
            },
            {
              id: "16d67c2e-0382-497f-9616-f850f31362a5",
              title: "Ontology Integration",
              description: "How ontologies are used and integrated within the Scientific Data Layer (SDL).",
              author: "SDL Team",
              date: "2025-06-25",
              published: true,
              slug: "architecture/ontology_integration",
              uuid: undefined,
            },
            {
              id: "83c498e5-4c65-4c99-a9b6-da07f93eeac8",
              title: "Platforms",
              slug: "architecture/platforms",
              uuid: undefined,
            },
            {
              id: "a3cba938-63a2-4fa7-82ce-6a1fdfc1076a",
              title: "Service Architecture Overview",
              published: true,
              authors: [Array],
              draft: true,
              slug: "architecture/sdl_services",
              uuid: undefined,
              children: [],
            },
          ],
        },
        {
          id: "3b6e0b3b-bdf8-47d9-9d2d-846ae02e45e3",
          title: "Entity Overview",
          author: "SDL Team",
          tags: [Array],
          version: 1,
          published: true,
          slug: "entity_overview",
          uuid: undefined,
          open: false,
          children: [
            {
              id: "27b4ef25-8d9b-4689-bf08-84159c8edc1c",
              title: "dcat:Catalog",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/dcat_catalog",
              uuid: undefined,
            },
            {
              id: "50e5bdb1-7aa2-4c0e-abe3-4f00232bd913",
              title: "dcat:Dataset",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/dcat_dataset",
              uuid: undefined,
            },
            {
              id: "a53bc456-1219-41f0-b8f3-ecf5245c4d59",
              title: "dcat:Distribution",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/dcat_distribution",
              uuid: undefined,
            },
            {
              id: "1390e5a5-5182-405e-8f99-20a6a86cc25f",
              title: "dcat:Resource",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/dcat_resource",
              uuid: undefined,
            },
            {
              id: "3c2e045f-437a-4b40-b3e3-dc03f7637ec6",
              title: "prov:Activity",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/prov_activity",
              uuid: undefined,
            },
            {
              id: "d6b105cf-4e4d-4605-a98e-7b71b7a6cf80",
              title: "prov:Agent",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/prov_agent",
              uuid: undefined,
            },
            {
              id: "4e2cb9d4-b7aa-4e63-b040-0efddcfbdc39",
              title: "prov:Entity",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/prov_entitiy",
              uuid: undefined,
            },
            {
              id: "8a790fe4-d6d1-41e3-b404-08d1696cb144",
              title: "sosa:FeatureOfInterest",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_feature_of_interest",
              uuid: undefined,
            },
            {
              id: "96d99738-12e1-4ed0-a19e-50cbd7e5cc16",
              title: "sosa:ObservableProperty",
              published: true,
              tags: [Array],
              authors: [Array],
              draft: true,
              slug: "entities/sosa_observable_property",
              uuid: undefined,
            },
            {
              id: "857c9b92-3c39-4608-8806-f7fc0345b0b3",
              title: "sosa:Observation",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_observation",
              uuid: undefined,
            },
            {
              id: "52f67437-d30a-4c84-9221-08dcf667d920",
              title: "sosa:Platform",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_platform",
              uuid: undefined,
            },
            {
              id: "740ed579-c185-4c59-a5b1-63a2024bb8a0",
              title: "sosa:Result",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_result",
              uuid: undefined,
            },
            {
              id: "3117d937-d2cd-4fa3-9621-2f2559fd5fc0",
              title: "sosa:Sample",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_sample",
              uuid: undefined,
            },
            {
              id: "b2b5744e-6cb9-4878-baff-16cfd9db0115",
              title: "sosa:Sampler",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_sampler",
              uuid: undefined,
            },
            {
              uid: "7d24f56b-0191-4df8-aaf5-2b7c3b0d8cb7",
              title: "sosa:Sampling",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/sosa_sampling",
              uuid: undefined,
            },
            {
              id: "7a0df2a9-e108-4ec8-bc14-11cd6f25edcf",
              title: "ssn:Deployment",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/ssn_deployment",
              uuid: undefined,
            },
            {
              id: "0ccfdb7a-0062-4c29-8e53-b3ea73a71be2",
              title: "ssn:Property",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/ssn_property",
              uuid: undefined,
            },
            {
              id: "b98d4d2a-2f2e-4bb5-8c1f-04fa7586f31f",
              title: "ssn:System",
              author: "SDL Team",
              tags: [Array],
              version: 1,
              published: true,
              slug: "entities/ssn_system",
              uuid: undefined,
            },
          ],
        },
        {
          id: "fedcee5c-aef3-41d6-975a-9dbea14ffd68",
          title: "RDF Ontologies in SDL",
          description: "A reference guide to the RDF namespaces and key classes used across the Scientific Data Layer (SDL).",
          author: "SDL Team",
          date: "2025-06-25",
          published: true,
          slug: "ontologies",
          uuid: undefined,
          open: false,
          children: [
            {
              id: "b3f22181-62f0-4676-aab3-34afb972d514",
              title: "DoCO (Document Components Ontology) Classes",
              slug: "ontologies/DoCO",
              uuid: undefined,
            },
            {
              id: "5d1ed897-c4e3-49d3-8d86-28b41540fb7e",
              title: "Detailed Descriptions of DoCO Classes",
              slug: "ontologies/doco_class_details",
              uuid: undefined,
            },
          ],
        },
        {
          id: "87b56bcd-f0fe-473a-b220-66f7fb99f48b",
          title: "What Is Scientific Data?",
          published: true,
          slug: "scientific_data",
          uuid: undefined,
        },
        {
          title: "URI namespaces",
          published: false,
          slug: "uris",
          uuid: undefined,
        },
      ],
    }],
    footerContent = "© 2024 Company Name",
    class: className = "",
    position = "left", // 'left' or 'right'
  } = $props();

  let items = $derived(navItems);
  let asideClass = "bg-gray-50 w-80";
  let positionClass = $derived.by(() => (position === "left" ? "ml-0" : "mr-2"));
  console.log("Nav Items:", navItems);
</script>

{#snippet iconClosed()}
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#000000" viewBox="0 0 256 256"
    ><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg
  >
{/snippet}

{#snippet iconOpen()}
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#000000" viewBox="0 0 256 256"
    ><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"></path></svg
  >{/snippet}

{#snippet navItem(item)}
  <div class="p-2 w-full flex bg-nav-item hover:border-r border-primary-300">
    <a href="{item.slug}" class="w-full flex">{item.title}</a>
  </div>
{/snippet}

{#snippet navItemGroup(item)}
  <div class="p-2 w-full flex bg-nav-item hover:border-r border-primary-300" >
    <a href="{item.slug}" class="w-full flex-1" onclick={() => (item.open = !item.open)}>{item.title}</a>
    {#if item.open}
      {@render iconOpen()}
    {:else}
      {@render iconClosed()}
   {/if}
  </div>
  <ul class="flex flex-col gap-0 p-0 m-0 { item.open ? 'block' : 'hidden' }">
    {#each item.children as child}
      {@render navItem(child)}
    {/each}
  </ul>
{/snippet}

<!-- Nav item snippet -->

<aside class={[{ class: className }, asideClass, positionClass]}>
  <!-- Logo container -->
  {#if logo}
    <div class="p-2">
      <!-- Logo -->
      <h1>{logo}</h1>
    </div>
  {/if}
  <!-- Controls -->
  {#if controls}
    <div class="">
      <!-- Control elements -->
      {@render controls()}
    </div>
  {/if}
  <!-- Navigation container -->
  <nav class="">
    <ul class="flex flex-col gap-0 p-0 m-0">
      {#each items[0].children as item}
        {#if item.children}
          <li class="m-0 p-0 border-primary-300">
            <NavGroup navGroup={item} />
          </li>
        {:else}
          <li class="m-0 p-0 border-primary-300">
            {@render navItem(item)}
          </li>
        {/if}
      {/each}
    </ul>
  </nav>
  <!-- Footer container -->
  {#if footerContent}
    <div class="">
      <!-- Footer content -->
    </div>
  {/if}
</aside>

<style>
</style>
