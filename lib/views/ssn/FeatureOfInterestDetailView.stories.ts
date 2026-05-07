import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SOSAFeatureOfInterest } from "@sdl/rdf/vocab/ssn";

import FeatureOfInterestDetailView from "./FeatureOfInterestDetailView.svelte";

const SSN = Namespace("http://www.w3.org/ns/ssn/");
const SOSA = Namespace("http://www.w3.org/ns/sosa/");
const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");

const BASE = "http://example.org/ns/systems/";

function makeFeature(
  uri: string,
  opts: {
    label?: string;
    comment?: string;
    hasSample?: string[];
    hasProperty?: string[];
  } = {},
): SOSAFeatureOfInterest {
  const store = graph();
  const subj = sym(uri);
  if (opts.label) store.add(subj, RDFS("label"), lit(opts.label, "en"));
  if (opts.comment) store.add(subj, RDFS("comment"), lit(opts.comment, "en"));
  for (const s of opts.hasSample ?? []) store.add(subj, SOSA("hasSample"), sym(s));
  for (const p of opts.hasProperty ?? []) store.add(subj, SSN("hasProperty"), sym(p));
  return new SOSAFeatureOfInterest(uri, store);
}

const meta: Meta<typeof FeatureOfInterestDetailView> = {
  title: "SDL/SSN/Feature Of Interest Detail View",
  component: FeatureOfInterestDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Rooftop station",
  args: {
    feature: makeFeature(`${BASE}sites/Site001`, {
      label: "Rooftop Station A",
      comment: "Rooftop weather monitoring site on building 5300.",
      hasProperty: [
        `${BASE}props/AirTemperature`,
        `${BASE}props/RelativeHumidity`,
      ],
      hasSample: [`${BASE}samples/Sample-0001`],
    }),
  },
};

export const Minimal: Story = {
  name: "Minimal (label only)",
  args: {
    feature: makeFeature(`${BASE}sites/Plot002`, {
      label: "Agricultural Plot 002",
    }),
  },
};
