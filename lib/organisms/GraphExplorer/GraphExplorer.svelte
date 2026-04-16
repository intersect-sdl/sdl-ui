<script lang="ts">
	import {
		SvelteFlow,
		Background,
		Controls,
		MiniMap,
		type NodeTypes,
		type EdgeTypes,
		type ColorMode,
	} from '@xyflow/svelte';
	import '@xyflow/svelte/dist/style.css';

	import GraphNode from './GraphNode.svelte';
	import GraphEdge from './GraphEdge.svelte';
	import type { GraphNode as GraphNodeType, GraphEdge as GraphEdgeType, DiagramType } from './types';

	/** Nodes to render in the graph */
	let {
		nodes = $bindable([]),
		edges = $bindable([]),
		diagramType = 'generic',
		readonly = false,
		showMiniMap = true,
		showControls = true,
		showBackground = true,
		colorMode = 'light',
		fitView = true,
		class: className = '',
		nodeTypes: userNodeTypes = {},
		edgeTypes: userEdgeTypes = {},
	}: {
		nodes: GraphNodeType[];
		edges: GraphEdgeType[];
		/** Diagram type preset — controls default styling */
		diagramType?: DiagramType;
		/** When true, disables node dragging and edge connections */
		readonly?: boolean;
		showMiniMap?: boolean;
		showControls?: boolean;
		showBackground?: boolean;
		colorMode?: ColorMode;
		fitView?: boolean;
		class?: string;
		/** Additional custom node types (merged with built-in GraphNode) */
		nodeTypes?: NodeTypes;
		/** Additional custom edge types (merged with built-in GraphEdge) */
		edgeTypes?: EdgeTypes;
	} = $props();

	const mergedNodeTypes: NodeTypes = $derived({
		graphNode: GraphNode,
		...userNodeTypes,
	});

	const mergedEdgeTypes: EdgeTypes = $derived({
		graphEdge: GraphEdge,
		...userEdgeTypes,
	});

	/** Apply diagram-type-specific defaults to nodes that don't have a type set */
	const resolvedNodes = $derived(
		nodes.map((n) => ({
			...n,
			type: n.type ?? 'graphNode',
			draggable: n.draggable ?? !readonly,
			connectable: n.connectable ?? !readonly,
		})),
	);

	const resolvedEdges = $derived(
		edges.map((e) => ({
			...e,
			type: e.type ?? 'graphEdge',
		})),
	);

	const defaultEdgeOptions = $derived({
		animated: false,
		type: 'graphEdge' as const,
		...(diagramType === 'ontology' ? { animated: true } : {}),
	});
</script>

<div class="graph-explorer h-screen {className}" data-diagram-type={diagramType}>
	<SvelteFlow
		nodes={resolvedNodes}
		edges={resolvedEdges}
		nodeTypes={mergedNodeTypes}
		edgeTypes={mergedEdgeTypes}
		{defaultEdgeOptions}
		{colorMode}
		{fitView}
		nodesDraggable={!readonly}
		nodesConnectable={!readonly}
		elementsSelectable={!readonly}
		on:nodeclick
		on:edgeclick
		on:paneclick
		on:connect
	>
		{#if showBackground}
			<Background />
		{/if}
		{#if showControls}
			<Controls />
		{/if}
		{#if showMiniMap}
			<MiniMap />
		{/if}
	</SvelteFlow>
</div>

<style>
	.graph-explorer {
		width: 100%;
		height: 100vh;
	}
</style>
