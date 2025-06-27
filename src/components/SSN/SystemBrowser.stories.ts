import SystemBrowser from "$lib/components/SSN/SystemBrowser.svelte";
import type { Meta, StoryObj } from "@storybook/svelte";
import { Catalog } from "@sdl/rdf/vocab/dcat";

import systemExampleFile from "./system-examples.ttl?raw";

const file = new File([systemExampleFile], "system-examples.ttl", { type: "text/turtle" });
const catalogPromise = await Catalog.fromFile("http://example.org/ns/systems/", file);

const meta: Meta<SystemBrowser> = {
  title: "SDL/SSN/System Browser",
  component: SystemBrowser,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<SystemBrowser>;

export const Default: Story = {
  name: "Default View",
  args: {
    catalogPromise: catalogPromise,
  },
};

