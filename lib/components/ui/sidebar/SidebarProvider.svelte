<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn.js';
	import { setSidebarContext } from './context.js';

	interface Props {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
		class?: string;
	}

	let {
		open = $bindable(true),
		onOpenChange,
		children,
		class: className,
	}: Props = $props();

	let openMobile = $state(false);
	let isMobile = $state(false);

	function setOpen(value: boolean) {
		open = value;
		onOpenChange?.(value);
	}

	function setOpenMobile(value: boolean) {
		openMobile = value;
	}

	function toggle() {
		if (isMobile) {
			openMobile = !openMobile;
		} else {
			setOpen(!open);
		}
	}

	$effect(() => {
		const mq = window.matchMedia('(max-width: 768px)');
		isMobile = mq.matches;
		const handler = (e: MediaQueryListEvent) => {
			isMobile = e.matches;
			if (e.matches) {
				open = true; // reset desktop state
			}
		};
		mq.addEventListener('change', handler);
		return () => mq.removeEventListener('change', handler);
	});

	$effect(() => {
		function handleKeydown(e: KeyboardEvent) {
			if (e.key === 'b' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				toggle();
			}
		}
		document.addEventListener('keydown', handleKeydown);
		return () => document.removeEventListener('keydown', handleKeydown);
	});

	setSidebarContext({
		get open() { return open; },
		get openMobile() { return openMobile; },
		get isMobile() { return isMobile; },
		setOpen,
		setOpenMobile,
		toggle,
	});
</script>

<div
	class={cn(
		'group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-[var(--sidebar-background)]',
		className
	)}
	style="--sidebar-width: var(--sidebar-width, 16rem); --sidebar-width-icon: var(--sidebar-width-icon, 3rem);"
>
	{@render children()}
</div>
