<script lang="ts">
    import { SvelteSet } from 'svelte/reactivity';
	import type { Nullable } from 'vitest';

    let { width = 100, height = 100, children } = $props();

    let canvas: HTMLCanvasElement;
	let items = new SvelteSet();

    function addItem(fn) {
		$effect(() => {
			items.add(fn);
			return () => items.delete(fn);
		});
	}

    $effect(() => {
		const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d');

        if (ctx != null) {
            ctx.clearRect(0, 0, width, height);
            items.forEach(fn => fn(ctx));
        }
	});
</script>

<canvas bind:this={canvas} {width} {height}>
	{@render children()}
</canvas>

<style>
	canvas {
		width: 100%;
		height: 100%;
	}
</style>