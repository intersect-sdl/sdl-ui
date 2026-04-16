<script lang="ts">
	import {
		SidebarProvider,
		Sidebar,
		SidebarContent,
		SidebarFooter,
		SidebarGroup,
		SidebarHeader,
		SidebarMenu,
		SidebarMenuButton,
		SidebarMenuItem,
		SidebarMenuSub,
		SidebarMenuSubButton,
		SidebarMenuSubItem,
		SidebarRail,
		SidebarSeparator,
		SidebarInset,
		SidebarTrigger,
	} from './index.js';
	import { ChevronDown } from 'lucide-svelte';
	import { Collapsible } from 'bits-ui';
	import { cn } from '$lib/utils/cn.js';

	interface NavItem {
		title: string;
		slug: string;
		isActive?: boolean;
		children?: NavItem[];
	}

	interface Props {
		side?: 'left' | 'right';
		variant?: 'sidebar' | 'floating' | 'inset';
		collapsible?: 'offcanvas' | 'icon' | 'none';
		open?: boolean;
		logo?: string;
		footerText?: string;
		navItems?: NavItem[];
		showInset?: boolean;
	}

	let {
		side = 'left',
		variant = 'sidebar',
		collapsible = 'offcanvas',
		open = $bindable(true),
		logo = 'SDL Platform',
		footerText = '© 2025 INTERSECT',
		navItems = [],
		showInset = false,
	}: Props = $props();
</script>

<SidebarProvider bind:open>
	<Sidebar {side} {variant} {collapsible}>
		<SidebarHeader>
			<div class="flex items-center gap-2 px-2 py-1.5">
				<span class="text-lg font-semibold truncate">{logo}</span>
			</div>
		</SidebarHeader>

		<SidebarContent>
			<SidebarGroup label="Navigation">
				<SidebarMenu>
					{#each navItems as item}
						<SidebarMenuItem>
							{#if item.children && item.children.length > 0}
								<Collapsible.Root open={item.isActive}>
									<Collapsible.Trigger
										class={cn(
											'peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-(--sidebar-ring) transition-[width,height,padding] hover:bg-(--sidebar-accent) hover:text-(--sidebar-accent-foreground) focus-visible:ring-2 active:bg-(--sidebar-accent) active:text-(--sidebar-accent-foreground) h-8 [&>svg]:size-4 [&>svg]:shrink-0'
										)}
									>
										<span class="flex-1 truncate">{item.title}</span>
										<ChevronDown
											class="ml-auto size-4 shrink-0 transition-transform duration-200 [[data-state=open]>&]:rotate-180"
										/>
									</Collapsible.Trigger>
									<Collapsible.Content>
										<SidebarMenuSub>
											{#each item.children as child}
												<SidebarMenuSubItem>
													<SidebarMenuSubButton href={child.slug} isActive={child.isActive}>
														<span>{child.title}</span>
													</SidebarMenuSubButton>
												</SidebarMenuSubItem>
											{/each}
										</SidebarMenuSub>
									</Collapsible.Content>
								</Collapsible.Root>
							{:else}
								<SidebarMenuButton href={item.slug} isActive={item.isActive}>
									<span>{item.title}</span>
								</SidebarMenuButton>
							{/if}
						</SidebarMenuItem>
					{/each}
				</SidebarMenu>
			</SidebarGroup>
		</SidebarContent>

		<SidebarSeparator />

		<SidebarFooter>
			<p class="px-2 text-xs text-(--sidebar-foreground)/50">{footerText}</p>
		</SidebarFooter>

		<SidebarRail />
	</Sidebar>

	{#if showInset}
		<SidebarInset>
			<header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
				<SidebarTrigger />
				<span class="text-sm text-muted-foreground">Main Content Area</span>
			</header>
			<div class="flex flex-1 flex-col gap-4 p-4">
				<div class="rounded-xl bg-(--muted)/50 p-6">
					<p class="text-sm text-(--muted-foreground)">
						This is the main content area using <code>SidebarInset</code>. Toggle the sidebar
						with the trigger button or press <kbd>⌘B</kbd>.
					</p>
				</div>
			</div>
		</SidebarInset>
	{/if}
</SidebarProvider>
