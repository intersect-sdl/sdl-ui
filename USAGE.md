---
uuid: 717210b3-f6a7-469a-acd1-cd2c52b78e50
---

# SDL UI Library - Usage Examples

## Modular Import Examples

### Example 1: Lightweight Atoms Only
Perfect for simple forms or basic UI elements.

```typescript
// Bundle size: ~5KB
import { Button, Input, Label } from '@sdl/ui/atoms';
import '@sdl/ui/styles';

// Use in your Svelte component
<Button variant="primary">Save</Button>
<Input type="text" placeholder="Enter name" />
<Label>User Name</Label>
```

### Example 2: Navigation with Molecules  
Great for layouts with navigation components.

```typescript
// Bundle size: ~15KB  
import { Button } from '@sdl/ui/atoms';
import { Sidebar, Collapsible } from '@sdl/ui/molecules';
import '@sdl/ui/styles';

// SSR-safe navigation
<div class="flex">
  {#if browser}
    <Sidebar navItems={menuData} />
  {:else}
    <!-- SSR fallback -->
    <nav>...</nav>
  {/if}
  <main>...</main>
</div>
```

### Example 3: Full Data Platform (Heavy)
Only when you need rich data visualization.

```bash
# Install peer dependencies first
pnpm add d3 echarts prosemirror-model prosemirror-view keycloak-js
```

```typescript  
// Bundle size: ~200KB+
import { Button } from '@sdl/ui/atoms';
import { Sidebar } from '@sdl/ui/molecules';
import { DataCatalog, Workspace } from '@sdl/ui/organisms';
import '@sdl/ui/styles';

// Full-featured data platform
<Workspace>
  <DataCatalog datasets={data} />
</Workspace>
```

## Migration Guide

### From Full Import
**Before:**
```typescript
import { Button, Sidebar, DataCatalog } from '@sdl/ui';
```

**After (Optimized):**
```typescript
import { Button } from '@sdl/ui/atoms';
import { Sidebar } from '@sdl/ui/molecules';  
// Only import DataCatalog if you have the peer dependencies
import { DataCatalog } from '@sdl/ui/organisms';
```

### Bundle Size Comparison

| Import Strategy | Bundle Size | Dependencies |
|----------------|-------------|-------------|
| `'@sdl/ui/atoms'` | 5KB | tailwind-merge |
| `'@sdl/ui/molecules'` | 15KB | + flowbite (optional) |
| `'@sdl/ui/organisms'` | 200KB+ | + d3, echarts, prosemirror |
| `'@sdl/ui'` (legacy) | 20KB | atoms + molecules only |

### Tree Shaking Benefits

The modular structure ensures:
- ✅ Only used components are bundled
- ✅ Heavy dependencies are optional
- ✅ SSR compatibility out of the box
- ✅ Progressive enhancement support