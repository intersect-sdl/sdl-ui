<script lang="ts">
  import type { ListProps } from './List.types';
  import ListItem from './ListItem.svelte';
  import { twMerge } from 'tailwind-merge';
  
  /**
   * List component props
   */
  const {
    header,
    items = [],
    inline = false,
    class: className = ''
  } = $props<ListProps>();

  /**
   * Computed classes for the list
   */
  const classes = $derived(twMerge(
    'list-none p-0 m-0',
    inline ? 'flex flex-row gap-4' : 'flex flex-col gap-2',
    className
  ));
</script>

<ul class={classes}>
  {#if header}
    <li class="font-bold text-lg mb-2">{header}</li>
  {/if}
  {#each items as item}
    <ListItem {item} />
  {/each}
</ul>
