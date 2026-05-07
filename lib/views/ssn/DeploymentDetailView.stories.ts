import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SSNDeployment } from "@sdl/rdf/vocab/ssn";

import DeploymentDetailView from "./DeploymentDetailView.svelte";

const SSN = Namespace("http://www.w3.org/ns/ssn/");
const PROV = Namespace("http://www.w3.org/ns/prov#");
const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");

const BASE = "http://example.org/ns/systems/";
const XSD_DT = "http://www.w3.org/2001/XMLSchema#dateTime";

function makeDeployment(
  uri: string,
  opts: {
    label?: string;
    comment?: string;
    deployedSystem?: string;
    startedAtTime?: string;
    endedAtTime?: string;
  } = {},
): SSNDeployment {
  const store = graph();
  const subj = sym(uri);
  if (opts.label) store.add(subj, RDFS("label"), lit(opts.label, "en"));
  if (opts.comment) store.add(subj, RDFS("comment"), lit(opts.comment, "en"));
  if (opts.deployedSystem) store.add(subj, SSN("deployedSystem"), sym(opts.deployedSystem));
  if (opts.startedAtTime) {
    store.add(subj, PROV("startedAtTime"), lit(opts.startedAtTime, undefined, sym(XSD_DT)));
  }
  if (opts.endedAtTime) {
    store.add(subj, PROV("endedAtTime"), lit(opts.endedAtTime, undefined, sym(XSD_DT)));
  }
  return new SSNDeployment(uri, store);
}

const meta: Meta<typeof DeploymentDetailView> = {
  title: "SDL/SSN/Deployment Detail View",
  component: DeploymentDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Active deployment",
  args: {
    deployment: makeDeployment(`${BASE}deployments/Deployment01`, {
      label: "Weather Station 01 — rooftop",
      comment: "Initial deployment to building 5300 rooftop, May 2026.",
      deployedSystem: `${BASE}WeatherStation01`,
      startedAtTime: "2026-05-01T08:00:00Z",
    }),
  },
};

export const Closed: Story = {
  name: "Closed deployment",
  args: {
    deployment: makeDeployment(`${BASE}deployments/Deployment02`, {
      label: "Pilot deployment",
      deployedSystem: `${BASE}SoilMonitoringUnitA`,
      startedAtTime: "2025-04-15T00:00:00Z",
      endedAtTime: "2026-04-15T00:00:00Z",
    }),
  },
};
