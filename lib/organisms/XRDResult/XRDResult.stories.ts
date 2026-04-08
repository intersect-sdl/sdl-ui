import type { Meta, StoryObj } from '@storybook/sveltekit';
import XRDResult from './XRDResult.svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
	title: 'ACL/XRDResult',
	component: XRDResult,
    parameters: {
		// More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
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
} satisfies Meta<XRDResult>;

export default meta;
type Story = StoryObj<typeof meta>;
 
export const Primary: Story = {};