import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SOSAProcedure } from "@sdl/rdf/vocab/ssn";

import ProcedureDetailView from "./ProcedureDetailView.svelte";

const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");
const DCT = Namespace("http://purl.org/dc/terms/");

const BASE = "http://example.org/ns/systems/";

function makeProcedure(
  uri: string,
  opts: { label?: string; comment?: string; source?: string[] } = {},
): SOSAProcedure {
  const store = graph();
  const subj = sym(uri);
  if (opts.label) store.add(subj, RDFS("label"), lit(opts.label, "en"));
  if (opts.comment) store.add(subj, RDFS("comment"), lit(opts.comment, "en"));
  for (const s of opts.source ?? []) store.add(subj, DCT("source"), sym(s));
  return new SOSAProcedure(uri, store);
}

const meta: Meta<typeof ProcedureDetailView> = {
  title: "SDL/SSN/Procedure Detail View",
  component: ProcedureDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Calibration procedure",
  args: {
    procedure: makeProcedure(`${BASE}procedures/CalibrationProto-v1`, {
      label: "Thermistor calibration v1",
      comment: "Three-point calibration against an NIST-traceable reference probe.",
      source: ["https://github.com/example/thermistor-calibration/blob/main/proto.md"],
    }),
  },
};

export const Minimal: Story = {
  name: "Minimal (label only)",
  args: {
    procedure: makeProcedure(`${BASE}procedures/Proto-Bare`, {
      label: "Bare protocol",
    }),
  },
};
