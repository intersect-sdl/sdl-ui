# Molecules

## Overview
Molecules are groups of atoms bonded together to form a functional unit. In web interfaces, they are small, reusable components made up of multiple atoms.

## Components in this Directory

### Cards & Content Display
- **Card** - Container component with header, body, and footer sections
- **Media Object** - Content with media (image/avatar) on left/right side
- **Feature Card** - Card highlighting a feature with icon, title, and description
- **Stats Card** - Card displaying statistical information with metrics
- **Testimonial Card** - Card for displaying user testimonials with avatar and quote

### Form Groups
- **Input Group** - Input field with labels, validation, and help text
- **Search Bar** - Search input with icon and optional filters
- **Form Field** - Complete form field with label, input, validation, and help text
- **File Upload** - Drag and drop file upload area with progress
- **Select Group** - Select dropdown with label and validation
- **Checkbox Group** - Group of related checkboxes with shared label
- **Radio Group** - Group of radio buttons with shared label

### Navigation Elements
- **Menu Item** - Single navigation item with icon, text, and optional badge
- **Breadcrumb** - Navigation breadcrumb trail with separators
- **Pagination** - Page navigation with previous/next and page numbers
- **Tab Item** - Individual tab with label and optional icon
- **Sidebar Item** - Navigation item for sidebar with icon and text
- **Navbar Brand** - Logo/brand area in navigation bar

### Interactive Elements
- **Tooltip** - Floating tooltip with trigger element
- **Alert Message** - Dismissible alert with icon, message, and actions
- **Badge Group** - Collection of related badges
- **Button Group** - Group of related action buttons
- **Dropdown Menu** - Dropdown menu with trigger and items
- **Modal Header** - Modal title bar with close button
- **Accordion Item** - Collapsible content section

### Data Display
- **List Item** - Individual item in a list with optional actions
- **Table Row** - Row in a data table with cells
- **Timeline Item** - Individual event in a timeline
- **Rating Display** - Star rating with optional text/count
- **Progress Bar** - Progress indicator with label and percentage
- **Avatar Group** - Collection of user avatars
- **Tag List** - Collection of removable tags

### Media & Content
- **Image Card** - Card with featured image and content
- **Video Player Controls** - Play/pause, seek, volume controls
- **Gallery Item** - Image thumbnail with overlay actions
- **Comment** - User comment with avatar, name, time, and content
- **Post Preview** - Article/post preview with title, excerpt, and meta

### Layout Helpers
- **Header Section** - Page/section header with title and actions
- **Footer Section** - Footer with links and copyright
- **Sidebar Section** - Collapsible sidebar content area
- **Content Block** - Reusable content section with consistent spacing

## Guidelines
1. Molecules should combine atoms to create more complex functionality
2. They should be focused on a single responsibility
3. They should be reusable across different contexts
4. They should handle their own internal state
5. They should emit events for parent components
6. Each molecule should be self-contained and not depend on other molecules
7. Molecules should be composable and work well together

## Best Practices
- Keep components focused and simple
- Use TypeScript for prop definitions and event types
- Create comprehensive Storybook stories showing all states
- Document all events, props, and slots
- Implement proper accessibility features (ARIA labels, keyboard navigation)
- Test all interaction states (hover, focus, active, disabled)
- Follow atomic design principles
- Use consistent naming conventions
- Support dark mode and theming
- Provide sensible defaults for all props

## Implementation Priority
**Phase 1 (Essential):**
- Card
- Input Group  
- Alert Message
- Button Group
- List Item

**Phase 2 (Common):**
- Search Bar
- Dropdown Menu
- Badge Group
- Progress Bar
- Modal Header

**Phase 3 (Advanced):**
- File Upload
- Timeline Item
- Rating Display
- Avatar Group
- Media Object

## Component Structure
Each molecule should include:
- `ComponentName.svelte` - Main component implementation
- `ComponentName.types.ts` - TypeScript type definitions
- `ComponentName.stories.ts` - Storybook stories
- `index.ts` - Export file
- `README.md` - Component documentation (optional for complex components)
