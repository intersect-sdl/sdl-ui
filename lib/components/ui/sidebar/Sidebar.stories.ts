// @ts-nocheck — Svelte 5 bindable props cause type mismatch with Storybook's Meta<Component>
import type { StoryObj } from '@storybook/sveltekit';
import SidebarDemo from './SidebarDemo.svelte';

const sampleNavItems = [
	{ title: 'Dashboard', slug: '/dashboard' },
	{ title: 'Datasets', slug: '/datasets', isActive: true },
	{
		title: 'Catalogs',
		slug: '#',
		isActive: true,
		children: [
			{ title: 'DCAT Catalog', slug: '/catalogs/dcat' },
			{ title: 'PROV Catalog', slug: '/catalogs/prov', isActive: true },
			{ title: 'SSN Catalog', slug: '/catalogs/ssn' },
		],
	},
	{
		title: 'Administration',
		slug: '#',
		children: [
			{ title: 'Users', slug: '/admin/users' },
			{ title: 'Roles', slug: '/admin/roles' },
			{ title: 'Settings', slug: '/admin/settings' },
		],
	},
	{ title: 'Documentation', slug: '/docs' },
];

const meta = {
	title: 'UI/Sidebar',
	component: SidebarDemo,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'A composable sidebar navigation system built on shadcn-svelte primitives.',
					'',
					'**Key features:**',
					'- Collapsible groups via bits-ui `Collapsible`',
					'- Keyboard shortcut: `⌘B` / `Ctrl+B`',
					'- Three collapse modes: `offcanvas`, `icon`, `none`',
					'- Left or right positioning',
					'- Sidebar variants: `sidebar`, `floating`, `inset`',
					'- Rail for drag-to-collapse',
					'',
					'Import individual primitives from `@sdl/ui/molecules`:',
					'```ts',
					"import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarGroup, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@sdl/ui/molecules';",
					'```',
				].join('\n'),
			},
		},
	},
	argTypes: {
		side: {
			control: { type: 'select' },
			options: ['left', 'right'],
			description: 'Which side of the viewport the sidebar appears on',
		},
		variant: {
			control: { type: 'select' },
			options: ['sidebar', 'floating', 'inset'],
			description: 'Visual variant of the sidebar',
		},
		collapsible: {
			control: { type: 'select' },
			options: ['offcanvas', 'icon', 'none'],
			description: 'Collapse behavior: slide off-canvas, shrink to icons, or fixed',
		},
		open: {
			control: 'boolean',
			description: 'Whether the sidebar is expanded',
		},
		logo: {
			control: 'text',
			description: 'Text displayed in the sidebar header',
		},
		footerText: {
			control: 'text',
			description: 'Footer text rendered at the bottom',
		},
		showInset: {
			control: 'boolean',
			description: 'Show a SidebarInset main content area alongside the sidebar',
		},
	},
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
	args: {
		side: 'left',
		open: true,
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
		showInset: false,
	},
};

export const WithInset: Story = {
	args: {
		side: 'left',
		open: true,
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
		showInset: true,
	},
};

export const RightSide: Story = {
	args: {
		side: 'right',
		open: true,
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
	},
};

export const Floating: Story = {
	args: {
		side: 'left',
		variant: 'floating',
		open: true,
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
		showInset: true,
	},
};

export const NonCollapsible: Story = {
	args: {
		side: 'left',
		collapsible: 'none',
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
	},
};

export const FlatNavigation: Story = {
	args: {
		side: 'left',
		open: true,
		logo: 'Simple App',
		navItems: [
			{ title: 'Home', slug: '/', isActive: true },
			{ title: 'About', slug: '/about' },
			{ title: 'Contact', slug: '/contact' },
		],
		footerText: 'v1.0.0',
	},
};

export const DeeplyNested: Story = {
	args: {
		side: 'left',
		open: true,
		logo: 'Data Explorer',
		navItems: [
			{ title: 'Overview', slug: '/overview' },
			{
				title: 'Sensors',
				slug: '#',
				isActive: true,
				children: [
					{ title: 'Temperature', slug: '/sensors/temp' },
					{ title: 'Humidity', slug: '/sensors/humidity' },
					{ title: 'Pressure', slug: '/sensors/pressure' },
					{ title: 'Wind Speed', slug: '/sensors/wind' },
				],
			},
			{
				title: 'Observations',
				slug: '#',
				children: [
					{ title: 'Recent', slug: '/observations/recent', isActive: true },
					{ title: 'Archived', slug: '/observations/archived' },
				],
			},
			{
				title: 'Workflows',
				slug: '#',
				children: [
					{ title: 'Active', slug: '/workflows/active' },
					{ title: 'Completed', slug: '/workflows/completed' },
					{ title: 'Drafts', slug: '/workflows/drafts' },
				],
			},
		],
		footerText: '© 2025 ORNL',
	},
};

export const Collapsed: Story = {
	args: {
		side: 'left',
		open: false,
		collapsible: 'offcanvas',
		logo: 'SDL Platform',
		navItems: sampleNavItems,
		footerText: '© 2025 INTERSECT',
		showInset: true,
	},
};
