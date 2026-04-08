<script lang="ts">
  import type { Snippet } from "svelte";
  import NavGroup from "./NavGroup.svelte";

  interface Props {
    logo?: string;
    controls?: Snippet<[any]>;
    navItems?: any[];
    footerContent?: string;
    class?: string;
    position?: "left" | "right";
  }

  let {
    logo = "Logo",
    controls = null,
    navItems = [],
    footerContent = "© 2024 Company Name",
    class: className = "",
    position = "left", // 'left' or 'right'
  } = $props();

  let items = $derived(navItems);
  let asideClass = "bg-gray-50 w-80 min-h-screen";
  let positionClass = $derived.by(() => (position === "left" ? "ml-0" : "mr-2"));
</script>

{#snippet navItem(item)}
  <div class="p-2 w-full flex bg-nav-item hover:border-r border-primary-300">
    <a href="{item.slug}" class="w-full flex">{item.title}</a>
  </div>
{/snippet}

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
      {#each items as section}
        {#if section.children}
          <NavGroup navGroup={section} />
        {:else}
          <li class="m-0 p-0 border-primary-300">
            {@render navItem(section)}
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
