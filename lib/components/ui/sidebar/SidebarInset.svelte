<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<main class={cn('relative flex w-full min-w-0 flex-1 flex-col bg-[var(--background)]', className)}>
	{@render children()}
</main>
