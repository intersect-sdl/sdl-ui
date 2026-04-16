<script lang="ts">
	import { cn } from '$lib/utils/cn.js';
	import { useSidebar } from './context.js';
	import { PanelLeft } from 'lucide-svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const ctx = useSidebar();
</script>

<button
	data-sidebar="trigger"
	onclick={() => ctx.toggle()}
	class={cn(
		'inline-flex h-7 w-7 items-center justify-center rounded-md text-sm whitespace-nowrap ring-offset-[var(--sidebar-background)] transition-colors hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--sidebar-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
		className
	)}
>
	<PanelLeft class="size-4" />
	<span class="sr-only">Toggle Sidebar</span>
</button>
