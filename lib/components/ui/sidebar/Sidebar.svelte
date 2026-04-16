<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';
	import { useSidebar } from './context.js';

	type Side = 'left' | 'right';
	type Variant = 'sidebar' | 'floating' | 'inset';
	type Collapsible = 'offcanvas' | 'icon' | 'none';

	interface Props {
		side?: Side;
		variant?: Variant;
		collapsible?: Collapsible;
		children: Snippet;
		class?: string;
	}

	let {
		side = 'left',
		variant = 'sidebar',
		collapsible = 'offcanvas',
		children,
		class: className,
	}: Props = $props();

	const ctx = useSidebar();
</script>

{#if collapsible === 'none'}
	<div
		class={cn(
			'flex h-full w-[var(--sidebar-width)] flex-col bg-[var(--sidebar-background)] text-[var(--sidebar-foreground)]',
			className
		)}
	>
		{@render children()}
	</div>
{:else}
	<div
		class="group peer hidden md:block text-[var(--sidebar-foreground)]"
		data-state={ctx.open ? 'expanded' : 'collapsed'}
		data-collapsible={ctx.open ? '' : collapsible}
		data-variant={variant}
		data-side={side}
	>
		<!-- Gap element for layout spacing -->
		<div
			class={cn(
				'relative w-[var(--sidebar-width)] bg-transparent transition-[width] duration-200 ease-linear',
				'group-data-[collapsible=offcanvas]:w-0',
				'group-data-[side=right]:rotate-180',
				variant === 'floating' || variant === 'inset'
					? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+theme(spacing.4))]'
					: 'group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]'
			)}
		></div>
		<div
			class={cn(
				'fixed inset-y-0 z-10 hidden h-svh w-[var(--sidebar-width)] transition-[left,right,width] duration-200 ease-linear md:flex',
				side === 'left'
					? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
					: 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
				variant === 'floating' || variant === 'inset'
					? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+theme(spacing.4)+2px)]'
					: 'group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)] group-data-[side=left]:border-r group-data-[side=right]:border-l',
				className
			)}
		>
			<div
				data-sidebar="sidebar"
				class={cn(
					'flex h-full w-full flex-col bg-[var(--sidebar-background)] group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-[var(--sidebar-border)] group-data-[variant=floating]:shadow-sm'
				)}
			>
				{@render children()}
			</div>
		</div>
	</div>
{/if}
