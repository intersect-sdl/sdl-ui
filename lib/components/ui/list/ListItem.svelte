<script lang="ts">
  import type { ListItemProps } from './ListItem.types';
  import { twMerge } from 'tailwind-merge';
  
  /**
   * ListItem component props
   */
  const {
    item,
    class: className = ''
  } = $props<ListItemProps>();

  /**
   * Computed classes for the list item
   */
  const classes = $derived(twMerge(
    'text-base',
    className
  ));
</script>

<li class={classes}>
  {#if typeof item === 'string'}
    {item}
  {:else if typeof item === 'object' && item !== null}
    {#if 'label' in item}
      {item.label}
    {:else if 'name' in item}
      {item.name}
    {:else if 'title' in item}
      {item.title}
    {:else}
      {JSON.stringify(item)}
    {/if}
  {:else}
    {String(item)}
  {/if}
</li>
