---
uuid: 94eafcee-b730-4a45-871f-3bf30ea0c769
---

# SDL UI Component Library

A modular Svelte component library for the Scientific Data Layer project, designed with selective imports to minimize bundle size and avoid unnecessary dependencies.

## Overview

This library provides a collection of reusable UI components designed specifically for working with RDF data and semantic web concepts. It includes components for rendering and editing various types of resources, data visualization, and workspace management.

## Features

### Semantic Components

- Dublin Core Terms (DCT) components
- Sensor Network (SSN) components
- DCAT Catalog components
- PROV provenance components

### Data Display

- Resource viewers and editors
- Data grids and lists
- Visualization components

### Workspace Management

- Container-based workspaces
- Navigation components
- Resource organization tools

## Installation

```bash
pnpm add @sdl/ui
```

## Usage

### Basic Components

```svelte
<script lang="ts">
  import { ResourceView, DataGrid } from '@sdl/ui';
  
  export let resources = [];
</script>

<DataGrid {resources}>
  <ResourceView slot="item" let:resource />
</DataGrid>
```

### Semantic Components

```svelte
<script lang="ts">
  import { DCT, SSN, PROV } from '@sdl/ui';
  
  export let metadata = {};
</script>

<DCT.TitleView value={metadata.title} />
<SSN.PlatformView platform={metadata.platform} />
<PROV.ActivityView activity={metadata.activity} />
```

### Workspace Components

```svelte
<script lang="ts">
  import { Workspace, WorkspaceNavigation } from '@sdl/ui';
  
  export let workspaceId = 'workspace1';
</script>

<Workspace {workspaceId}>
  <WorkspaceNavigation />
  <slot />
</Workspace>
```

## Component Categories

### Resource Components

Core components for working with RDF resources:

- `ResourceView`: Display resource details
- `ResourceEditor`: Edit resource properties
- `ResourceList`: List of resources
- `ResourceGrid`: Grid view of resources

### Semantic Components

Components for specific vocabularies:

- `DCT/*`: Dublin Core Terms components
- `SSN/*`: Sensor Network components
- `PROV/*`: Provenance components
- `DCAT/*`: Data Catalog components

### Data Components

Generic data display components:

- `DataGrid`: Tabular data display
- `List`: Generic list component
- `Tree`: Hierarchical data display
- `Canvas`: Drawing and visualization

### Workspace Components

Components for managing workspaces:

- `Workspace`: Main workspace container
- `WorkspaceMenu`: Navigation menu
- `WorkspaceNavigation`: Breadcrumb navigation

## Styling

The library uses Tailwind CSS with custom configuration:

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {
      // Custom theme extensions
    }
  },
  plugins: [
    require('flowbite/plugin')
  ]
}
```

## Development

### Project Structure

```
libs/ui/
├── src/
│   ├── components/     # UI components
│   │   ├── DCT/       # Dublin Core components
│   │   ├── SSN/       # Sensor Network components
│   │   ├── PROV/      # Provenance components
│   │   └── ...
│   ├── stores/        # Svelte stores
│   └── utils/         # Helper functions
├── stories/           # Storybook stories
└── tests/            # Component tests
```

### Running Storybook

```bash
pnpm storybook
```

### Testing

```bash
pnpm test
```

## Contributing

1. Follow component organization pattern
2. Add Storybook stories
3. Include tests
4. Document props and events

## License

MIT

Go into the `package.json` and give your package the desired name through the `"name"` option. Also consider adding a `"license"` field and point it to a `LICENSE` file which you can create from a template (one popular option is the [MIT license](https://opensource.org/license/mit/)).

To publish your library to [npm](https://www.npmjs.com):

```bash
npm publish
```
