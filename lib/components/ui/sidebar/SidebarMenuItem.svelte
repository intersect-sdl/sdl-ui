<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<li data-sidebar="menu-item" class={cn('group/menu-item relative', className)}>
	{@render children()}
</li>
