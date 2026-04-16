<script lang="ts">
	import { cn } from '$lib/utils/cn.js';
	import { useSidebar } from './context.js';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const ctx = useSidebar();
</script>

<button
	data-sidebar="rail"
	aria-label="Toggle Sidebar"
	tabindex={-1}
	onclick={() => ctx.toggle()}
	title="Toggle Sidebar"
	class={cn(
		'absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-[var(--sidebar-border)] focus-visible:ring-2 focus-visible:ring-[var(--sidebar-ring)] group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex',
		'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
		'[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
		'group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-[var(--sidebar-background)]',
		'[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
		'[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
		className
	)}
></button>
