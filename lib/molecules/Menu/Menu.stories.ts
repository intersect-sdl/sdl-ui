import type { Meta, StoryObj } from '@storybook/sveltekit';
import Menu from './Menu.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'Components/Menu',
	component: Menu,
	tags: ['autodocs'],
	argTypes: {
		Color: { control: 'color' },
		size: {
			control: { type: 'select' },
			options: ['xs', 'sm', 'md', 'lg', 'xl']
		}
	}
} satisfies Meta<Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
	args: {
	}
};
