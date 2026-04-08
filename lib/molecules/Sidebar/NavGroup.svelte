<script lang="ts">
  import type { PageMeta } from "@sdl/doc-gen";

  let { navGroup }: { navGroup: PageMeta } = $props();

console.log("NavGroup:", navGroup);

  let open = $state(false);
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

<div class="p-2 w-full flex bg-nav-item hover:border-r border-primary-300">
  <a href={navGroup.slug} class="w-full flex" onclick={() => (open = !open)}><span class="w-full">{navGroup.title}</span>
  {#if open}
    {@render iconOpen()}
  {:else}
    {@render iconClosed()}
  {/if}
  </a>
</div>
<ul class="flex flex-col gap-0 p-0 m-0 ml-2 {open ? 'block' : 'hidden'}">
  {#each navGroup.children as child}
    {@render navItem(child)}
  {/each}
</ul>
