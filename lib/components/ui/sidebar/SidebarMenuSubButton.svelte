<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		href?: string;
		isActive?: boolean;
		children: Snippet;
		onclick?: (e: MouseEvent) => void;
		class?: string;
	}

	let {
		href,
		isActive = false,
		children,
		onclick,
		class: className,
	}: Props = $props();
</script>

{#if href}
	<a
		{href}
		data-sidebar="menu-sub-button"
		data-active={isActive}
		class={cn(
			'flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-[var(--sidebar-foreground)] outline-hidden ring-[var(--sidebar-ring)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] focus-visible:ring-2 active:bg-[var(--sidebar-accent)] active:text-[var(--sidebar-accent-foreground)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-[var(--sidebar-accent-foreground)] text-xs',
			isActive && 'bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]',
			className
		)}
	>
		{@render children()}
	</a>
{:else}
	<button
		{onclick}
		data-sidebar="menu-sub-button"
		data-active={isActive}
		class={cn(
			'flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-[var(--sidebar-foreground)] outline-hidden ring-[var(--sidebar-ring)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] focus-visible:ring-2 active:bg-[var(--sidebar-accent)] active:text-[var(--sidebar-accent-foreground)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-[var(--sidebar-accent-foreground)] text-xs',
			isActive && 'bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]',
			className
		)}
	>
		{@render children()}
	</button>
{/if}
