import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, parse } from "rdflib";

import SystemBrowser from "./SystemBrowser.svelte";
import systemExamplesTtl from "./system-examples.ttl?raw";

const BASE = "http://example.org/ns/systems/";

function loadGraph() {
  const store = graph();
  parse(systemExamplesTtl as string, store, BASE, "text/turtle");
  return store;
}

const meta: Meta<SystemBrowser> = {
  title: "SDL/SSN/SystemBrowser",
  component: SystemBrowser,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Two systems with sub-sensors",
  args: {
    graph: loadGraph(),
    roots: [`${BASE}WeatherStation01`, `${BASE}SoilMonitoringUnitA`],
  },
};

export const SingleSystem: Story = {
  args: {
    graph: loadGraph(),
    roots: [`${BASE}WeatherStation01`],
  },
};

export const Empty: Story = {
  args: {
    graph: graph(),
    roots: [],
  },
};
