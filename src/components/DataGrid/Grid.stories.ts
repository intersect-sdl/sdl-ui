import type { Meta, StoryObj } from '@storybook/svelte';
import Grid from './DataGrid.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'Components/Grid',
	component: Grid,
	tags: ['autodocs'],
	argTypes: {
		Color: { control: 'color' },
		size: {
			control: { type: 'select' },
			options: ['xsmall', 'small', 'medium', 'large', 'xlarge']
		}
	},
	data: {}
} satisfies Meta<Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
	args: {
		data: {
			rows: [
				{
					cell: [
						{ data: '1', isHeader: true },
						{ data: '2', isHeader: true },
						{ data: '3', isHeader: true }
					]
				},
				{ cell: [{ data: '4' }, { data: '5' }, { data: '6' }] },
				{ cell: [{ data: '7' }, { data: '8' }, { data: '9' }] },
				{
					cell: [
						{ data: '10', colspan: 2 },
						{ data: '11', rowspan: 2 }
					]
				},
				{ cell: [{ data: '12' }, { data: '13' }] }
			]
		}
	}
};
