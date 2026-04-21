import type { Meta, StoryObj } from "@storybook/sveltekit";
import { graph, Namespace, lit, sym } from "rdflib";
import { SOSASensor } from "@sdl/rdf/vocab/ssn";

import SensorDetailView from "./SensorDetailView.svelte";

const SSN = Namespace("http://www.w3.org/ns/ssn/");
const SOSA = Namespace("http://www.w3.org/ns/sosa/");
const RDFS = Namespace("http://www.w3.org/2000/01/rdf-schema#");

const BASE = "http://example.org/ns/systems/";

/**
 * Build a populated SOSASensor with a shared rdflib store so the
 * component can resolve predicates directly, mirroring production
 * usage where `@sdl/rdf` resource classes are constructed against a
 * parsed graph.
 */
function makeSensor(
  uri: string,
  opts: { label?: string; comment?: string; observes?: string[]; madeObservation?: string[] } = {},
): SOSASensor {
  const store = graph();
  const subj = sym(uri);
  if (opts.label) {
    store.add(subj, RDFS("label"), lit(opts.label, "en"));
  }
  if (opts.comment) {
    store.add(subj, RDFS("comment"), lit(opts.comment, "en"));
  }
  for (const p of opts.observes ?? []) {
    store.add(subj, SSN("observes"), sym(p));
  }
  for (const o of opts.madeObservation ?? []) {
    store.add(subj, SOSA("madeObservation"), sym(o));
  }
  return new SOSASensor(uri, store);
}

const meta: Meta<typeof SensorDetailView> = {
  title: "SDL/SSN/Sensor Detail View",
  component: SensorDetailView,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Temperature sensor",
  args: {
    sensor: makeSensor(`${BASE}TemperatureSensor01`, {
      label: "Temperature Sensor 01",
      comment: "Rooftop-mounted thermistor sampling at 1 Hz.",
      observes: [`${BASE}props/AirTemperature`],
      madeObservation: [
        `${BASE}observations/Obs-0001`,
        `${BASE}observations/Obs-0002`,
      ],
    }),
  },
};

export const Minimal: Story = {
  name: "Minimal (no observations)",
  args: {
    sensor: makeSensor(`${BASE}HumiditySensor01`, {
      label: "Humidity Sensor 01",
      observes: [`${BASE}props/RelativeHumidity`],
    }),
  },
};

export const Empty: Story = {
  name: "Empty sensor",
  args: {
    sensor: makeSensor(`${BASE}UnknownSensor`),
  },
};
