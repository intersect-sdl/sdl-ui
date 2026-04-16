import { getContext, setContext } from 'svelte';

const SIDEBAR_CONTEXT_KEY = Symbol('sidebar');

export interface SidebarState {
	open: boolean;
	openMobile: boolean;
	isMobile: boolean;
	setOpen: (value: boolean) => void;
	setOpenMobile: (value: boolean) => void;
	toggle: () => void;
}

export function setSidebarContext(state: SidebarState): void {
	setContext(SIDEBAR_CONTEXT_KEY, state);
}

export function useSidebar(): SidebarState {
	return getContext<SidebarState>(SIDEBAR_CONTEXT_KEY);
}
