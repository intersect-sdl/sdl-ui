import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SOSAObservation } from "@sdl/rdf/vocab/ssn";

import ObservationDetailView from "./ObservationDetailView.svelte";

const SOSA = Namespace("http://www.w3.org/ns/sosa/");
const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");
const XSD = Namespace("http://www.w3.org/2001/XMLSchema#");

const BASE = "http://example.org/ns/systems/";

interface ObservationFixture {
  label?: string;
  comment?: string;
  madeBySensor?: string;
  hasFeatureOfInterest?: string;
  observedProperty?: string;
  usedProcedure?: string;
  hasResult?: string;
  hasSimpleResult?: { value: string; datatype?: string };
  resultTime?: string;
  phenomenonTime?: string;
}

function makeObservation(uri: string, fx: ObservationFixture = {}): SOSAObservation {
  const store = graph();
  const subj = sym(uri);
  if (fx.label) store.add(subj, RDFS("label"), lit(fx.label, "en"));
  if (fx.comment) store.add(subj, RDFS("comment"), lit(fx.comment, "en"));
  if (fx.madeBySensor) store.add(subj, SOSA("madeBySensor"), sym(fx.madeBySensor));
  if (fx.hasFeatureOfInterest) store.add(subj, SOSA("hasFeatureOfInterest"), sym(fx.hasFeatureOfInterest));
  if (fx.observedProperty) store.add(subj, SOSA("observedProperty"), sym(fx.observedProperty));
  if (fx.usedProcedure) store.add(subj, SOSA("usedProcedure"), sym(fx.usedProcedure));
  if (fx.hasResult) store.add(subj, SOSA("hasResult"), sym(fx.hasResult));
  if (fx.hasSimpleResult) {
    const dt = fx.hasSimpleResult.datatype ? sym(fx.hasSimpleResult.datatype) : undefined;
    store.add(subj, SOSA("hasSimpleResult"), lit(fx.hasSimpleResult.value, undefined, dt));
  }
  if (fx.resultTime) {
    store.add(subj, SOSA("resultTime"), lit(fx.resultTime, undefined, sym(XSD("dateTime").value)));
  }
  if (fx.phenomenonTime) {
    store.add(subj, SOSA("phenomenonTime"), lit(fx.phenomenonTime, undefined, sym(XSD("dateTime").value)));
  }
  return new SOSAObservation(uri, store);
}

const meta: Meta<typeof ObservationDetailView> = {
  title: "SDL/SSN/Observation Detail View",
  component: ObservationDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Temperature observation",
  args: {
    observation: makeObservation(`${BASE}observations/Obs-0001`, {
      label: "Rooftop temperature at 2026-04-21T12:00Z",
      comment: "Scheduled observation from the rooftop weather station.",
      madeBySensor: `${BASE}TemperatureSensor01`,
      hasFeatureOfInterest: `${BASE}sites/Site001`,
      observedProperty: `${BASE}props/AirTemperature`,
      usedProcedure: `${BASE}procedures/ThermistorSampling`,
      hasSimpleResult: { value: "21.3", datatype: "http://www.w3.org/2001/XMLSchema#float" },
      resultTime: "2026-04-21T12:00:00Z",
      phenomenonTime: "2026-04-21T12:00:00Z",
    }),
  },
};

export const WithComplexResult: Story = {
  name: "Complex result",
  args: {
    observation: makeObservation(`${BASE}observations/Obs-0002`, {
      label: "Soil moisture time-series window",
      madeBySensor: `${BASE}SoilMoistureSensor01`,
      hasFeatureOfInterest: `${BASE}sites/Plot002`,
      observedProperty: `${BASE}props/SoilMoisture`,
      hasResult: `${BASE}results/Result-0002`,
      phenomenonTime: "2026-04-21T00:00:00Z",
      resultTime: "2026-04-21T00:05:00Z",
    }),
  },
};

export const Minimal: Story = {
  name: "Minimal observation",
  args: {
    observation: makeObservation(`${BASE}observations/Obs-0003`, {
      observedProperty: `${BASE}props/RelativeHumidity`,
      hasSimpleResult: { value: "67.4", datatype: "http://www.w3.org/2001/XMLSchema#float" },
    }),
  },
};
