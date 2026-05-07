import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SOSAObservableProperty } from "@sdl/rdf/vocab/ssn";

import ObservablePropertyDetailView from "./ObservablePropertyDetailView.svelte";

const SSN = Namespace("http://www.w3.org/ns/ssn/");
const SOSA = Namespace("http://www.w3.org/ns/sosa/");
const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");

const BASE = "http://example.org/ns/systems/";

function makeProperty(
  uri: string,
  opts: {
    label?: string;
    comment?: string;
    isObservedBy?: string[];
    isPropertyOf?: string[];
  } = {},
): SOSAObservableProperty {
  const store = graph();
  const subj = sym(uri);
  if (opts.label) store.add(subj, RDFS("label"), lit(opts.label, "en"));
  if (opts.comment) store.add(subj, RDFS("comment"), lit(opts.comment, "en"));
  for (const s of opts.isObservedBy ?? []) store.add(subj, SOSA("isObservedBy"), sym(s));
  for (const f of opts.isPropertyOf ?? []) store.add(subj, SSN("isPropertyOf"), sym(f));
  return new SOSAObservableProperty(uri, store);
}

const meta: Meta<typeof ObservablePropertyDetailView> = {
  title: "SDL/SSN/Observable Property Detail View",
  component: ObservablePropertyDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Air temperature",
  args: {
    property: makeProperty(`${BASE}props/AirTemperature`, {
      label: "Air temperature",
      comment: "Dry-bulb air temperature at 2 m above ground.",
      isObservedBy: [`${BASE}TemperatureSensor01`],
      isPropertyOf: [`${BASE}sites/Site001`],
    }),
  },
};

export const Minimal: Story = {
  name: "Minimal (label only)",
  args: {
    property: makeProperty(`${BASE}props/RelativeHumidity`, {
      label: "Relative humidity",
    }),
  },
};
