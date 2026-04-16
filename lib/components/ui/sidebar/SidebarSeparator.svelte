<script lang="ts">
	import { cn } from '$lib/utils/cn.js';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();
</script>

<hr data-sidebar="separator" class={cn('mx-2 w-auto bg-[var(--sidebar-border)]', className)} />
