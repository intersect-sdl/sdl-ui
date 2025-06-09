import type { Meta, StoryObj } from '@storybook/svelte';
import Chart from './Chart.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'Components/Chart',
	component: Chart,
	tags: ['autodocs'],
	argTypes: {
		Color: { control: 'color' },
		size: {
			control: { type: 'select' },
			options: ['xsmall', 'small', 'medium', 'large', 'xlarge']
		}
	}
} satisfies Meta<Chart>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
	args: {
		data: Array.from({length: 4000}, () => Math.floor(Math.random() * 400)),
		title: 'Test Chart'
	}
};
