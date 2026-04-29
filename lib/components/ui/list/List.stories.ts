// @ts-nocheck — Svelte 5 snippet-based props cause type mismatch with Storybook's Meta<Component>
import type { StoryObj } from "@storybook/sveltekit";
import ListDemo from "./ListDemo.svelte";

const datasetItems = [
  {
    title: "Atmospheric CO₂ Observations",
    href: "#co2",
    description: "Hourly CO₂ concentration measurements from the Mauna Loa observatory.",
  },
  {
    title: "Sea Surface Temperature Grids",
    href: "#sst",
    description: "Daily 0.25° global sea surface temperature reanalysis.",
    selected: true,
  },
  {
    title: "Soil Moisture Profiles",
    href: "#soil",
    description: "In-situ soil moisture from the SOILCOSM cosmic-ray neutron network.",
  },
  {
    title: "X-Ray Diffraction Patterns",
    href: "#xrd",
    description: "Raw .xrdml diffraction patterns from the ACL XRD repository.",
  },
];

const tagItems = [
  { title: "climate", href: "#climate" },
  { title: "geophysics", href: "#geophysics" },
  { title: "materials", href: "#materials" },
  { title: "spectroscopy", href: "#spectroscopy" },
];

const meta = {
  title: "UI/List",
  component: ListDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: [
          "A composable list primitive built on the shadcn-svelte `Item` block.",
          "",
          "**Composition:**",
          "- `List` renders a section with optional heading + vocabulary `Badge` and an outer container whose layout is selected by the `layout` prop:",
          "  - `list` (default) — bordered, divided single-column rows. Container owns the chrome; rows are borderless `Item`s.",
          "  - `grid` — responsive 2-column grid of `outline` `Item` cards.",
          "  - `stack` — single-column stack of `outline` `Item` cards (no dividers).",
          "  - `inline` — chip/tag wrap (`muted`/`sm` `Item`s).",
          "- `ListItem` renders a shadcn `Item.Root`. When `href` is provided it uses Item's `child` snippet to render as an `<a>`, picking up the built-in `[a]:hover:bg-muted` treatment.",
          "- `List` pushes per-layout `variant`/`size` defaults to its `ListItem` children via Svelte context; individual items can override.",
          "- Items are provided via the `children` snippet — `List` does not own the item shape.",
          "",
          "Used by the DCAT detail views (`CatalogDetailView`, `DatasetDetailView`) to render dataset, service, sub-catalog, resource, and distribution collections.",
          "",
          "```svelte",
          "<List title=\"Datasets\" vocabTerm=\"dcat:dataset\" layout=\"list\" empty=\"No datasets.\">",
          "  {#each datasets as item (item.uri)}",
          "    <ListItem href={item.getLink()} selected={item.uri === selectedUri}>",
          "      <span property=\"dct:title\" class=\"font-medium\">{item.title}</span>",
          "    </ListItem>",
          "  {/each}",
          "</List>",
          "```",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Section heading rendered above the list (h3).",
    },
    vocabTerm: {
      control: "text",
      description: "Optional RDF vocabulary term shown as an outline Badge in the header.",
    },
    layout: {
      control: { type: "select" },
      options: ["list", "grid", "stack", "inline"],
      description:
        "Item layout: traditional bordered+divided list (default), 2-col card grid, single-column card stack, or chip wrap.",
    },
    empty: {
      control: "text",
      description: "Empty-state message shown when no items are rendered.",
    },
    showDescriptions: {
      control: "boolean",
      description: "(Demo only) render each item's description below its title.",
    },
    itemVariant: {
      control: { type: "select" },
      options: [undefined, "default", "outline", "muted"],
      description:
        "Override the shadcn Item variant inherited from the parent List layout.",
    },
    itemSize: {
      control: { type: "select" },
      options: [undefined, "default", "sm", "xs"],
      description:
        "Override the shadcn Item size inherited from the parent List layout.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const List_: Story = {
  name: "List (default)",
  args: {
    title: "Datasets",
    vocabTerm: "dcat:dataset",
    layout: "list",
    items: datasetItems,
    showDescriptions: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Traditional single-column list. The container owns the border and dividers; each row is a borderless shadcn `Item`. Anchors get the built-in `[a]:hover:bg-muted` treatment from `Item`.",
      },
    },
  },
};

export const Grid: Story = {
  args: {
    title: "Datasets",
    vocabTerm: "dcat:dataset",
    layout: "grid",
    items: datasetItems,
  },
};

export const Stack: Story = {
  args: {
    title: "Distributions",
    vocabTerm: "dcat:distribution",
    layout: "stack",
    items: datasetItems,
    showDescriptions: true,
  },
};

export const Inline: Story = {
  args: {
    title: "Keywords",
    vocabTerm: "dcat:keyword",
    layout: "inline",
    items: tagItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Compact chips (`Item` variant `muted`, size `sm`) used for keyword/tag collections.",
      },
    },
  },
};

export const WithSelection: Story = {
  args: {
    title: "Datasets",
    vocabTerm: "dcat:dataset",
    layout: "list",
    items: datasetItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "The second item passes `selected` to apply the active visual treatment (`bg-accent/40` ring) and `aria-current=\"true\"` on its anchor.",
      },
    },
  },
};

export const NoBadge: Story = {
  args: {
    title: "Members",
    vocabTerm: undefined,
    layout: "list",
    items: datasetItems,
  },
};

export const NoTitle: Story = {
  args: {
    title: undefined,
    vocabTerm: undefined,
    layout: "list",
    items: datasetItems,
  },
  parameters: {
    docs: {
      description: {
        story: "When `title` is omitted the section header (and `aria-labelledby`) is suppressed.",
      },
    },
  },
};

export const Empty: Story = {
  args: {
    title: "Datasets",
    vocabTerm: "dcat:dataset",
    layout: "list",
    empty: "No datasets in this catalog yet.",
    items: [],
  },
};
