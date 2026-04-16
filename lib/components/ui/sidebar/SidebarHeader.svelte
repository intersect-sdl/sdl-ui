<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<div data-sidebar="header" class={cn('flex flex-col gap-2 p-2', className)}>
	{@render children()}
</div>
