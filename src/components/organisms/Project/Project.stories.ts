import type { Meta, StoryObj } from '@storybook/sveltekit';
import ProjectPage from './ProjectPage.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'Application/Project',
	component: ProjectPage,
    parameters: {
		// More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
		layout: 'fullscreen',
		sveltekit_experimental: {
			stores: {
				page: {
					data: {
						user: { name: 'Jane Doe' }
					}
				},
				navigating: {
					route: {
						id: '/storybook'
					}
				},
				updated: true
			}
		}
    }
} satisfies Meta<ProjectPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const withHeader: Story = {};