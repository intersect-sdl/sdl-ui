// @ts-nocheck — Svelte 5 bindable props cause type mismatch with Storybook's Meta<Component>
import type { StoryObj } from '@storybook/sveltekit';
import ButtonDemo from './ButtonDemo.svelte';
import ButtonAllVariants from './ButtonAllVariants.svelte';

const meta = {
	title: 'UI/Button',
	component: ButtonDemo,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
			description: 'Visual style variant',
		},
		size: {
			control: { type: 'select' },
			options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
			description: 'Button size',
		},
		disabled: {
			control: { type: 'boolean' },
			description: 'Whether the button is disabled',
		},
		href: {
			control: { type: 'text' },
			description: 'If set, renders as an anchor element',
		},
		label: {
			control: { type: 'text' },
			description: 'Button label text',
		},
	},
	tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		label: 'Button',
	},
};

export const Outline: Story = {
	args: {
		variant: 'outline',
		label: 'Outline',
	},
};

export const Secondary: Story = {
	args: {
		variant: 'secondary',
		label: 'Secondary',
	},
};

export const Ghost: Story = {
	args: {
		variant: 'ghost',
		label: 'Ghost',
	},
};

export const Destructive: Story = {
	args: {
		variant: 'destructive',
		label: 'Destructive',
	},
};

export const Link: Story = {
	args: {
		variant: 'link',
		label: 'Link Button',
	},
};

export const Small: Story = {
	args: {
		size: 'sm',
		label: 'Small',
	},
};

export const Large: Story = {
	args: {
		size: 'lg',
		label: 'Large',
	},
};

export const ExtraSmall: Story = {
	args: {
		size: 'xs',
		label: 'XS',
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
		label: 'Disabled',
	},
};

export const AsLink: Story = {
	args: {
		href: 'https://example.com',
		label: 'Visit Site',
	},
};

export const DisabledLink: Story = {
	args: {
		href: 'https://example.com',
		disabled: true,
		label: 'Disabled Link',
	},
};

export const AllVariants: Story = {
	render: () => ({
		Component: ButtonAllVariants,
	}),
};
