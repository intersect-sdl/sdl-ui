import type { Node, Edge } from '@xyflow/svelte';

/** Visual style presets for different diagram types */
export type DiagramType = 'erd' | 'ontology' | 'class' | 'generic';

/** A single property/field displayed inside a graph node */
export interface GraphNodeProperty {
	name: string;
	type?: string;
	/** Whether this property is a key/identifier (shown with a key icon) */
	isKey?: boolean;
}

/** A section/compartment within a graph node (e.g., "Properties", "Methods") */
export interface GraphNodeSection {
	label: string;
	items: GraphNodeProperty[];
}

/** Data payload for a GraphNode */
export interface GraphNodeData {
	/** Display label for the node */
	label: string;
	/** Optional subtitle (e.g., namespace, stereotype) */
	subtitle?: string;
	/** Sections rendered as compartments inside the node (properties, methods, etc.) */
	sections?: GraphNodeSection[];
	/** CSS color override for the node header */
	headerColor?: string;
	/** Optional badge/tag shown in the header (e.g., "Entity", "Class", "Interface") */
	badge?: string;
	[key: string]: unknown;
}

/** Data payload for a GraphEdge */
export interface GraphEdgeData {
	/** Label displayed on the edge */
	label?: string;
	/** Cardinality/multiplicity at the source end */
	sourceCardinality?: string;
	/** Cardinality/multiplicity at the target end */
	targetCardinality?: string;
	[key: string]: unknown;
}

/** Typed node for the GraphExplorer */
export type GraphNode = Node<GraphNodeData>;

/** Typed edge for the GraphExplorer */
export type GraphEdge = Edge<GraphEdgeData>;
