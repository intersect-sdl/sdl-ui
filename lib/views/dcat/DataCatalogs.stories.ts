import type { Meta, StoryObj } from '@storybook/sveltekit';

import { graph, parse } from 'rdflib';
import { Catalog } from '@sdl/rdf/vocab/dcat';
import DataCatalogs from './DataCatalogs.svelte';

import aclRDF from './repositories.ttl?raw';

const meta = {
	title: 'SDL/DCAT/Catalog View',
	component: DataCatalogs,
	parameters: {
		layout: 'fullscreen',
		a11y: {
			test: 'error'
		}
	}
} satisfies Meta<DataCatalogs>;

export default meta;
type Story = StoryObj<typeof meta>;

const BASE_URI = 'http://acl.intersect.ornl.gov/dms/drs/';

/**
 * The currently published `@sdl/rdf@0.1.0` does not yet ship `Catalog.fromFile`,
 * so we parse the Turtle into an rdflib store directly and instantiate the
 * Catalog from that store. Once a newer `@sdl/rdf` is published this can be
 * replaced with `Catalog.fromFile(BASE_URI, file)`.
 */
function loadCatalog(turtle: string, uri: string): Promise<Catalog> {
	return new Promise((resolve, reject) => {
		try {
			const store = graph();
			parse(turtle, store, uri, 'text/turtle', (err) => {
				if (err) {
					reject(err);
					return;
				}
				resolve(new Catalog(uri, store));
			});
		} catch (err) {
			reject(err as Error);
		}
	});
}

const catalog = loadCatalog(aclRDF, BASE_URI);

const rejectAfter = (message: string, delay = 1000): Promise<Catalog> => {
	const p = new Promise<Catalog>((_, reject) =>
		setTimeout(() => reject(new globalThis.Error(message)), delay)
	);
	// Mark as handled so the browser does not log an unhandledrejection;
	// the component's {#await ...:catch} block still receives the rejection.
	p.catch(() => {});
	return p;
};

export const Default: Story = {
	args: {
		catalogPromise: catalog
	}
};

export const Loading: Story = {
	args: {
		// unresolved promise: stays in loading state
		catalogPromise: new Promise<Catalog>(() => {})
	}
};

export const Failed: Story = {
	args: {
		catalogPromise: rejectAfter('Failed to load catalog from registry.', 500)
	}
};

/**
 * Renders the catalog at a small viewport (375px) so the sticky aside
 * collapses and the mobile Sheet "Open page navigation" trigger is exercised.
 */
export const Mobile: Story = {
	args: {
		catalogPromise: catalog
	},
	parameters: {
		viewport: {
			defaultViewport: 'mobile1'
		}
	}
};

/**
 * Catalog with no member resources so the Contents card and TOC member
 * groups render their empty states.
 */
function loadEmptyCatalog(uri: string): Promise<Catalog> {
	const emptyTurtle = `
@prefix dcat: <http://www.w3.org/ns/dcat#> .
@prefix dct:  <http://purl.org/dc/terms/> .

<${uri}> a dcat:Catalog ;
	dct:title "Empty catalog"@en ;
	dct:description "A catalog with no members."@en .
`;
	return loadCatalog(emptyTurtle, uri);
}

export const Empty: Story = {
	args: {
		catalogPromise: loadEmptyCatalog(BASE_URI)
	}
};