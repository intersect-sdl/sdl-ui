import type { Meta, StoryObj } from '@storybook/sveltekit';
import Header from './Header.svelte';

const meta = {
	title: 'Components/Header',
	component: Header,
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ['autodocs'],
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
} satisfies Meta<Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedIn: Story = {
};

export const LoggedOut: Story = {
};
