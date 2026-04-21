// SDL UI Library - Generic UI Components
// For domain-specific views, use: import { ... } from '@sdl/ui/views'
// For complex features, use: import { ... } from '@sdl/ui/features'

// UI Primitives — simple components (no name conflicts)
export * from './components/ui/badge/index.js';
export * from './components/ui/icon/index.js';
export * from './components/ui/spinner/index.js';
export * from './components/ui/typography/index.js';
export * from './components/ui/sidebar/index.js';

// UI Primitives — named exports to avoid conflicts between compound components
// (Collapsible & Input both export `Root`; alias to disambiguate.)
export { Input } from './components/ui/input/index.js';
export {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from './components/ui/collapsible/index.js';
export { Button, buttonVariants, type ButtonProps, type ButtonSize, type ButtonVariant } from './components/ui/button/index.js';
export { Header } from './components/ui/header/index.js';
export { Label } from './components/ui/label/index.js';
export { List, ListItem } from './components/ui/list/index.js';
export { Menu } from './components/ui/menu/index.js';
export { FlexRender, renderComponent, renderSnippet, createSvelteTable } from './components/ui/data-table/index.js';

// Compound UI components — import directly for sub-components:
//   import * as Menubar from '@sdl/ui/components/ui/menubar'
//   import * as NavigationMenu from '@sdl/ui/components/ui/navigation-menu'
//   import * as Table from '@sdl/ui/components/ui/table'

// Utilities
export { cn, type WithElementRef, type WithoutChild, type WithoutChildren, type WithoutChildrenOrChild } from './utils.js';