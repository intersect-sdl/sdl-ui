import type { Meta, StoryObj } from '@storybook/svelte';

import { Catalog } from '@sdl/rdf/vocab/dcat'
import DataCatalogs from './DataCatalogs.svelte';

import aclRDF from "./repositories.ttl?raw";


const meta = {
	title: 'Application/DataCatalogs',
	component: DataCatalogs,
	parameters: {
		// More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
		layout: 'fullscreen'
	}
} satisfies Meta<DataCatalogs>;

export default meta;
type Story = StoryObj<typeof meta>;

const file = new File([aclRDF], "repositories.ttl?", { type: "text/turtle" });

console.log ("file: ", file)

const catalog = Catalog.fromFile("http://acl.intersect.ornl.gov/dms/drs/", file);
console.log("catalog: ", catalog);

export const Default: Story = {
  args: {
    catalogPromise: catalog,
  },
};

