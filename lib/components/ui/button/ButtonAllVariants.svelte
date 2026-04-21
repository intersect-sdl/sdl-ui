<script lang="ts">
	import Button from './button.svelte';
	import "$lib/app.css";
	import "$lib/components.css";

	const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const;
	const sizes = ['xs', 'sm', 'default', 'lg'] as const;
</script>

<div class="flex flex-col gap-8 p-6">
	<div>
		<h3 class="text-sm font-medium text-muted-foreground mb-3">Variants</h3>
		<div class="flex flex-wrap items-center gap-3">
			{#each variants as variant}
				<Button {variant}>{variant}</Button>
			{/each}
		</div>
	</div>

	<div>
		<h3 class="text-sm font-medium text-muted-foreground mb-3">Sizes</h3>
		<div class="flex flex-wrap items-center gap-3">
			{#each sizes as size}
				<Button {size}>{size}</Button>
			{/each}
		</div>
	</div>

	<div>
		<h3 class="text-sm font-medium text-muted-foreground mb-3">States</h3>
		<div class="flex flex-wrap items-center gap-3">
			<Button>Enabled</Button>
			<Button disabled>Disabled</Button>
			<Button href="https://example.com">As Link</Button>
			<Button href="https://example.com" disabled>Disabled Link</Button>
		</div>
	</div>
</div>
