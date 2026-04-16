<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<ul data-sidebar="menu" class={cn('flex w-full min-w-0 flex-col gap-1', className)}>
	{@render children()}
</ul>
