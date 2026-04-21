import type { Meta, StoryObj } from '@storybook/sveltekit';
import List from './List.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'Components/List',
	component: List,
	tags: ['autodocs'],
	argTypes: {
		listHeader: {},
		listData: {}
	}
} satisfies Meta<List>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const withHeader: Story = {
	args: {
		listHeader: "Fruit",
		listData: ['Apple', 'Banana', 'Citrus', 'Date', 'Elderberry', 'Fig'],
		inline: false
	}
};

export const withoutHeader: Story = {
	args: {
		listData: ['Apple', 'Banana', 'Citrus', 'Date', 'Elderberry', 'Fig']
	}
};