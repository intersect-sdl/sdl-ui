<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	type Size = 'sm' | 'default' | 'lg';
	type Variant = 'default' | 'outline';

	interface Props {
		href?: string;
		isActive?: boolean;
		variant?: Variant;
		size?: Size;
		children: Snippet;
		onclick?: (e: MouseEvent) => void;
		class?: string;
	}

	let {
		href,
		isActive = false,
		variant = 'default',
		size = 'default',
		children,
		onclick,
		class: className,
	}: Props = $props();

	const baseClasses =
		'peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-[var(--sidebar-ring)] transition-[width,height,padding] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] focus-visible:ring-2 active:bg-[var(--sidebar-accent)] active:text-[var(--sidebar-accent-foreground)] disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-[var(--sidebar-accent)] data-[active=true]:font-medium data-[active=true]:text-[var(--sidebar-accent-foreground)] data-[state=open]:hover:bg-[var(--sidebar-accent)] data-[state=open]:hover:text-[var(--sidebar-accent-foreground)] group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0';

	const sizeClasses: Record<Size, string> = {
		sm: 'h-7 text-xs',
		default: 'h-8 text-sm',
		lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!',
	};

	const variantClasses: Record<Variant, string> = {
		default: 'hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]',
		outline:
			'bg-[var(--sidebar-background)] shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] hover:shadow-[0_0_0_1px_var(--sidebar-accent)]',
	};
</script>

{#if href}
	<a
		{href}
		data-sidebar="menu-button"
		data-size={size}
		data-active={isActive}
		class={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
	>
		{@render children()}
	</a>
{:else}
	<button
		{onclick}
		data-sidebar="menu-button"
		data-size={size}
		data-active={isActive}
		class={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
	>
		{@render children()}
	</button>
{/if}
