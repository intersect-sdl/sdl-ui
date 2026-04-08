<script lang="ts">
  import type { CollapsibleProps } from './Collapsible.types';
  import { twMerge } from 'tailwind-merge';
  import { slide } from 'svelte/transition';
  import { createEventDispatcher } from 'svelte';
  
  /**
   * Collapsible component props with content render functions
   */
  const {
    open = false,
    duration = 0.2,
    easing = 'ease',
    class: className = '',
    headerContent,
    children
  } = $props<CollapsibleProps & {
    headerContent?: () => unknown;
    children?: () => unknown;
  }>();

  /**
   * Current state
   */
  let isOpen = $state(open);

  /**
   * Event dispatcher
   */
  const dispatch = createEventDispatcher<{
    open: void;
    close: void;
  }>();

  /**
   * Handle toggle
   */
  function handleToggle() {
    isOpen = !isOpen;
    dispatch(isOpen ? 'open' : 'close');
  }

  /**
   * Computed classes
   */
  const classes = $derived(twMerge(
    'border rounded-lg overflow-hidden',
    className
  ));

  const headerClasses = $derived(twMerge(
    'flex items-center justify-between w-full p-4',
    'text-left bg-gray-50 hover:bg-gray-100',
    'focus:outline-none focus:ring-2 focus:ring-blue-500'
  ));

  const contentClasses = $derived(twMerge(
    'p-4'
  ));
</script>

<div class={classes}>
  <button
    type="button"
    class={headerClasses}
    onclick={handleToggle}
    aria-expanded={isOpen}
  >
    <div class="flex-1">
      {@render headerContent?.()}
    </div>
    <svg
      class="w-6 h-6 transform transition-transform duration-200"
      class:rotate-180={isOpen}
      viewBox="0 0 24 24"
    >
      <path
        fill="currentColor"
        d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"
      />
    </svg>
  </button>

  {#if isOpen}
    <div
      class={contentClasses}
      transition:slide={{ duration: duration * 1000, easing }}
    >
      {@render children?.()}
    </div>
  {/if}
</div>
