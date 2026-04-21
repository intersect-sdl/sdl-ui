<script lang="ts">
	import { Handle, Position, type NodeProps } from '@xyflow/svelte';
	import type { GraphNodeData } from './types';

	let { data, isConnectable }: NodeProps<GraphNodeData> = $props();

	const headerBg = $derived(data.headerColor ?? 'var(--primary)');
	const headerFg = $derived(data.headerColor ? '#fff' : 'var(--primary-foreground)');
</script>

<div class="graph-node">
	<div class="graph-node-header" style:background-color={headerBg} style:color={headerFg}>
		<span class="graph-node-title">{data.label}</span>
		{#if data.badge}
			<span class="graph-node-badge">{data.badge}</span>
		{/if}
	</div>

	{#if data.subtitle}
		<div class="graph-node-subtitle">{data.subtitle}</div>
	{/if}

	{#if data.sections?.length}
		{#each data.sections as section, i}
			<div class="graph-node-section" class:graph-node-section-border={i > 0}>
				{#if section.label}
					<div class="graph-node-section-label">{section.label}</div>
				{/if}
				{#each section.items as item}
					<div class="graph-node-property">
						{#if item.isKey}
							<span class="graph-node-key" title="Key">🔑</span>
						{/if}
						<span class="graph-node-prop-name">{item.name}</span>
						{#if item.type}
							<span class="graph-node-prop-type">{item.type}</span>
						{/if}
					</div>
				{/each}
			</div>
		{/each}
	{/if}

	<Handle type="target" position={Position.Top} {isConnectable} />
	<Handle type="target" position={Position.Left} {isConnectable} />
	<Handle type="source" position={Position.Bottom} {isConnectable} />
	<Handle type="source" position={Position.Right} {isConnectable} />
</div>

<style>
	.graph-node {
		background: var(--background, #fff);
		border: 1px solid var(--border, #d2d2d2);
		border-radius: var(--radius, 0.5rem);
		min-width: 180px;
		font-family: inherit;
		font-size: 0.8125rem;
		box-shadow: 0 1px 4px rgb(0 0 0 / 0.08);
	}

	.graph-node-header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.375rem 0.625rem;
		border-radius: var(--radius, 0.5rem) var(--radius, 0.5rem) 0 0;
		font-weight: 600;
	}

	.graph-node-title {
		flex: 1;
	}

	.graph-node-badge {
		font-size: 0.625rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		opacity: 0.85;
		background: rgb(255 255 255 / 0.2);
		padding: 0.0625rem 0.375rem;
		border-radius: 0.25rem;
	}

	.graph-node-subtitle {
		padding: 0.1875rem 0.625rem;
		font-size: 0.6875rem;
		color: var(--muted-foreground, #757575);
		border-bottom: 1px solid var(--border, #d2d2d2);
	}

	.graph-node-section {
		padding: 0.25rem 0.625rem;
	}

	.graph-node-section-border {
		border-top: 1px solid var(--border, #d2d2d2);
	}

	.graph-node-section-label {
		font-size: 0.625rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--muted-foreground, #757575);
		margin-bottom: 0.125rem;
	}

	.graph-node-property {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.0625rem 0;
	}

	.graph-node-key {
		font-size: 0.625rem;
	}

	.graph-node-prop-name {
		flex: 1;
	}

	.graph-node-prop-type {
		color: var(--muted-foreground, #757575);
		font-size: 0.75rem;
		font-style: italic;
	}
</style>
