import type { Meta, StoryObj } from '@storybook/svelte';

import { Catalog } from '@sdl/rdf/vocab/dcat'
import DataCatalogs from './DataCatalogs.svelte';

import aclRDF from "./repositories.ttl?raw";


const meta = {
	title: 'Application/DCAT/Catalog View',
	component: DataCatalogs,
	parameters: {
		// More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
	}
} satisfies Meta<DataCatalogs>;

export default meta;
type Story = StoryObj<typeof meta>;

const file = new File([aclRDF], "repositories.ttl?", { type: "text/turtle" });
const catalog = Catalog.fromFile("http://acl.intersect.ornl.gov/dms/drs/", file);

export const Default: Story = {
  args: {
    catalogPromise: catalog,
  },
};

const resolveAfter = (value: Catalog, delay = 1000): Promise<Catalog> => new Promise((resolve) => setTimeout(() => resolve(value), delay));

const rejectAfter = (message: string, delay = 1000): Promise<string> => new Promise((_, reject) => setTimeout(() => reject(new Error(message)), delay));

export const Loading: Story = {
  args: {
    // unresolved promise: stays in loading state
    catalogPromise: new Promise(() => {}),
  },
};

export const Success: Story = {
  args: {
    catalogPromise: catalog
  },
};

export const Error: Story = {
  args: {
    catalogPromise: rejectAfter("Oops, something went wrong!", 500),
  },
};