import type { Meta, StoryObj } from '@storybook/sveltekit';
import GraphExplorer from './GraphExplorer.svelte';
import type { GraphNode, GraphEdge } from './types';

const meta: Meta<typeof GraphExplorer> = {
	title: 'Organisms/GraphExplorer',
	component: GraphExplorer,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'An interactive graph diagram viewer built on Svelte Flow. Supports ERD, ontology, class diagrams, and generic graph layouts with custom node compartments, edge labels, and cardinality annotations.',
			},
		},
	},
	argTypes: {
		diagramType: {
			control: 'select',
			options: ['generic', 'erd', 'ontology', 'class'],
			description: 'Diagram style preset',
		},
		readonly: {
			control: 'boolean',
			description: 'Disable dragging and connections',
		},
		showMiniMap: {
			control: 'boolean',
			description: 'Show the mini-map overlay',
		},
		showControls: {
			control: 'boolean',
			description: 'Show zoom/fit controls',
		},
		showBackground: {
			control: 'boolean',
			description: 'Show the dot-grid background',
		},
		fitView: {
			control: 'boolean',
			description: 'Auto-fit the viewport on load',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Sample data: ERD
// ---------------------------------------------------------------------------
const erdNodes: GraphNode[] = [
	{
		id: 'person',
		position: { x: 0, y: 0 },
		data: {
			label: 'Person',
			badge: 'Entity',
			headerColor: '#04682a',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'id', type: 'uuid', isKey: true },
						{ name: 'name', type: 'string' },
						{ name: 'email', type: 'string' },
						{ name: 'created_at', type: 'datetime' },
					],
				},
			],
		},
	},
	{
		id: 'organization',
		position: { x: 350, y: 0 },
		data: {
			label: 'Organization',
			badge: 'Entity',
			headerColor: '#04682a',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'id', type: 'uuid', isKey: true },
						{ name: 'name', type: 'string' },
						{ name: 'url', type: 'url' },
					],
				},
			],
		},
	},
	{
		id: 'project',
		position: { x: 175, y: 250 },
		data: {
			label: 'Project',
			badge: 'Entity',
			headerColor: '#04682a',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'id', type: 'uuid', isKey: true },
						{ name: 'title', type: 'string' },
						{ name: 'status', type: 'enum' },
					],
				},
			],
		},
	},
];

const erdEdges: GraphEdge[] = [
	{
		id: 'e-person-org',
		source: 'person',
		target: 'organization',
		data: { label: 'memberOf', sourceCardinality: '0..*', targetCardinality: '1' },
	},
	{
		id: 'e-person-project',
		source: 'person',
		target: 'project',
		data: { label: 'owns', sourceCardinality: '1', targetCardinality: '0..*' },
	},
	{
		id: 'e-org-project',
		source: 'organization',
		target: 'project',
		data: { label: 'sponsors', sourceCardinality: '1', targetCardinality: '0..*' },
	},
];

export const ERD: Story = {
	args: {
		nodes: erdNodes,
		edges: erdEdges,
		diagramType: 'erd',
		showMiniMap: true,
		showControls: true,
		showBackground: true,
		fitView: true,
	},
};

// ---------------------------------------------------------------------------
// Sample data: Ontology (DCAT-style)
// ---------------------------------------------------------------------------
const ontologyNodes: GraphNode[] = [
	{
		id: 'catalog',
		position: { x: 200, y: 0 },
		data: {
			label: 'dcat:Catalog',
			badge: 'Class',
			headerColor: '#1a56db',
			subtitle: 'http://www.w3.org/ns/dcat#Catalog',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'dct:title', type: 'xsd:string' },
						{ name: 'dct:description', type: 'xsd:string' },
						{ name: 'dct:publisher', type: 'foaf:Agent' },
					],
				},
			],
		},
	},
	{
		id: 'dataset',
		position: { x: 0, y: 220 },
		data: {
			label: 'dcat:Dataset',
			badge: 'Class',
			headerColor: '#1a56db',
			subtitle: 'http://www.w3.org/ns/dcat#Dataset',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'dct:title', type: 'xsd:string' },
						{ name: 'dct:temporal', type: 'dct:PeriodOfTime' },
						{ name: 'dcat:distribution', type: 'dcat:Distribution' },
					],
				},
			],
		},
	},
	{
		id: 'distribution',
		position: { x: 400, y: 220 },
		data: {
			label: 'dcat:Distribution',
			badge: 'Class',
			headerColor: '#1a56db',
			subtitle: 'http://www.w3.org/ns/dcat#Distribution',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'dcat:accessURL', type: 'xsd:anyURI' },
						{ name: 'dcat:mediaType', type: 'xsd:string' },
						{ name: 'dcat:byteSize', type: 'xsd:decimal' },
					],
				},
			],
		},
	},
];

const ontologyEdges: GraphEdge[] = [
	{
		id: 'e-catalog-dataset',
		source: 'catalog',
		target: 'dataset',
		data: { label: 'dcat:dataset', sourceCardinality: '1', targetCardinality: '0..*' },
	},
	{
		id: 'e-dataset-dist',
		source: 'dataset',
		target: 'distribution',
		data: { label: 'dcat:distribution', sourceCardinality: '1', targetCardinality: '0..*' },
	},
];

export const Ontology: Story = {
	args: {
		nodes: ontologyNodes,
		edges: ontologyEdges,
		diagramType: 'ontology',
		showMiniMap: true,
		showControls: true,
		showBackground: true,
		fitView: true,
	},
};

// ---------------------------------------------------------------------------
// Sample data: Class diagram
// ---------------------------------------------------------------------------
const classNodes: GraphNode[] = [
	{
		id: 'animal',
		position: { x: 150, y: 0 },
		data: {
			label: 'Animal',
			badge: 'Abstract',
			headerColor: '#7c3aed',
			sections: [
				{
					label: 'Properties',
					items: [
						{ name: 'name', type: 'string' },
						{ name: 'age', type: 'number' },
					],
				},
				{
					label: 'Methods',
					items: [{ name: 'speak()', type: 'string' }, { name: 'move()', type: 'void' }],
				},
			],
		},
	},
	{
		id: 'dog',
		position: { x: 0, y: 230 },
		data: {
			label: 'Dog',
			badge: 'Class',
			headerColor: '#7c3aed',
			sections: [
				{
					label: 'Properties',
					items: [{ name: 'breed', type: 'string' }],
				},
				{
					label: 'Methods',
					items: [{ name: 'fetch()', type: 'void' }],
				},
			],
		},
	},
	{
		id: 'cat',
		position: { x: 300, y: 230 },
		data: {
			label: 'Cat',
			badge: 'Class',
			headerColor: '#7c3aed',
			sections: [
				{
					label: 'Properties',
					items: [{ name: 'indoor', type: 'boolean' }],
				},
				{
					label: 'Methods',
					items: [{ name: 'purr()', type: 'void' }],
				},
			],
		},
	},
];

const classEdges: GraphEdge[] = [
	{
		id: 'e-dog-animal',
		source: 'dog',
		target: 'animal',
		data: { label: 'extends' },
	},
	{
		id: 'e-cat-animal',
		source: 'cat',
		target: 'animal',
		data: { label: 'extends' },
	},
];

export const ClassDiagram: Story = {
	args: {
		nodes: classNodes,
		edges: classEdges,
		diagramType: 'class',
		showMiniMap: false,
		showControls: true,
		showBackground: true,
		fitView: true,
	},
};

// ---------------------------------------------------------------------------
// Minimal / empty
// ---------------------------------------------------------------------------
export const Empty: Story = {
	args: {
		nodes: [],
		edges: [],
		diagramType: 'generic',
		showMiniMap: false,
		showControls: true,
		showBackground: true,
		fitView: true,
	},
};

// ---------------------------------------------------------------------------
// Readonly mode
// ---------------------------------------------------------------------------
export const Readonly: Story = {
	args: {
		nodes: erdNodes,
		edges: erdEdges,
		diagramType: 'erd',
		readonly: true,
		showMiniMap: true,
		showControls: true,
		showBackground: true,
		fitView: true,
	},
};
