import type { Meta, StoryObj } from '@storybook/sveltekit';
import Experiment from './Experiment.svelte';

const meta = {
	title: 'Application/Experiment',
	component: Experiment,
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	args: {
		experiment: {
			name: "test",
			synopsis: "Lorem ipsum odor amet, consectetuer adipiscing elit. Mattis fusce cubilia pretium primis metus euismod enim. Lacus iaculis nisi senectus id inceptos efficitur. Mus habitant orci ut molestie id sit penatibus nec quam. Cursus nibh nec tempor proin maecenas tempus mi in platea. Habitant tempus vestibulum sit pellentesque inceptos augue lorem. Leo massa nisi dis augue duis taciti luctus donec. Montes litora ridiculus, inceptos inceptos sodales facilisis diam. Gravida tincidunt fames nostra ac at fermentum. Morbi proin tempus habitasse lacus euismod. \
					   Arcu maecenas rhoncus eleifend vivamus inceptos enim ex tempus turpis. Sem in torquent cras sagittis mollis ornare volutpat. Per tempus pharetra tempor taciti massa pulvinar aenean volutpat turpis. Feugiat ornare rhoncus dolor aliquet pellentesque varius posuere habitasse. Malesuada risus fusce, ligula habitant vulputate accumsan sodales fringilla. Hac egestas sollicitudin vitae pulvinar ultricies hac fusce dapibus. Commodo phasellus egestas sem consequat pellentesque diam. \
					   Pellentesque taciti habitasse blandit ultricies et eros. Interdum blandit semper morbi eleifend nisl velit mi. Pretium sed tincidunt ullamcorper parturient sodales felis vestibulum condimentum. Ac tellus etiam arcu phasellus fermentum, litora interdum. Egestas molestie leo cubilia erat dapibus vitae; netus lacinia elit. Sem nostra orci augue sodales amet. Efficitur felis ultrices enim lorem neque neque. Lacinia rutrum fusce lacus maximus ipsum aliquam condimentum. Tempus morbi habitant enim ullamcorper ligula proin sagittis justo montes.",
			datasets: ["ds1","ds2"]
		}
	},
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
} satisfies Meta<Experiment>;

export default meta;
type Story = StoryObj<typeof meta>;

export const primary: Story = {};
