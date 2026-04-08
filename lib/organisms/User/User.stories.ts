import type { Meta, StoryObj } from '@storybook/sveltekit';
import User from './User.svelte';

const meta = {
	title: 'ACL/User',
	component: User,
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ['autodocs'],
	parameters: {
		// More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
		layout: 'fullscreen',
		sveltekit_experimental: {
			stores: {
				data: {
					user: {
						name: "",
						email: "",
						idToken: "",
						accessToken: "",
						refreshToken: ""
					},
					status: true
				}
			}
		},
		navigating: {
			route: {
				id: '/storybook'
			}
		},
		updated: true
	}
} satisfies Meta<User>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedIn: Story = {
	parameters: {
		sveltekit_experimental: {
			stores: {
				data: {
						user: {
							name: 'Swen',
							email: "",
							idToken: "",
							accessToken: "",
							refreshToken: ""
						},
						status: true
				}
			}
		}
	}
};

export const LoggedOut: Story = {
	parameters: {
		sveltekit_experimental: {
			stores: {
				data: {
					user: {},
					status: false
				}
			}
		}
	}
};
