import type { Meta, StoryObj } from '@storybook/svelte';
import { within, userEvent, expect, waitFor } from '@storybook/test';

import DataCatalogs from './DataCatalogs.svelte';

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

export const Default: Story = {
  args: {
    subject_uri: "http://acl.intersect.ornl.gov/dms/drs/",
  },
};

