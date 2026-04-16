<script lang="ts">
	import {
		BaseEdge,
		EdgeLabel,
		getBezierPath,
		type EdgeProps,
	} from '@xyflow/svelte';
	import type { GraphEdgeData } from './types';

	let {
		id,
		sourceX,
		sourceY,
		targetX,
		targetY,
		sourcePosition,
		targetPosition,
		data,
		markerEnd,
		style,
	}: EdgeProps<GraphEdgeData> = $props();

	let [edgePath, labelX, labelY] = $derived(
		getBezierPath({
			sourceX,
			sourceY,
			targetX,
			targetY,
			sourcePosition,
			targetPosition,
		}),
	);
</script>

<BaseEdge {id} path={edgePath} {markerEnd} {style} />

{#if data?.label}
	<EdgeLabel x={labelX} y={labelY}>
		<div class="graph-edge-label">{data.label}</div>
	</EdgeLabel>
{/if}

{#if data?.sourceCardinality}
	<EdgeLabel x={sourceX} y={sourceY + 16}>
		<div class="graph-edge-cardinality">{data.sourceCardinality}</div>
	</EdgeLabel>
{/if}

{#if data?.targetCardinality}
	<EdgeLabel x={targetX} y={targetY - 16}>
		<div class="graph-edge-cardinality">{data.targetCardinality}</div>
	</EdgeLabel>
{/if}

<style>
	.graph-edge-label {
		background: var(--background, #fff);
		border: 1px solid var(--border, #d2d2d2);
		border-radius: 0.25rem;
		padding: 0.125rem 0.375rem;
		font-size: 0.6875rem;
		color: var(--foreground, #161f24);
		white-space: nowrap;
	}

	.graph-edge-cardinality {
		font-size: 0.625rem;
		color: var(--muted-foreground, #757575);
		font-weight: 600;
		white-space: nowrap;
	}
</style>
