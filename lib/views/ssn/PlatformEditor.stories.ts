import PlatformEditor from "./PlatformEditor.svelte";
import type { Meta, StoryObj } from "@storybook/sveltekit";

const meta: Meta<PlatformEditor> = {
  title: "SDL/SSN/Platform Editor",
  component: PlatformEditor,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<PlatformEditor>;

export const Default: Story = {
  name: "Default View",
  args: {},
};

export const WithPrefilledPlatform: Story = {
  name: "Prefilled Platform Info",
  args: {
    platform: {
      "@id": "http://example.org/platforms/ffb309db-65fc-4f0a-b1d9-c1be4dbb6544",
      "@type": "sosa:Platform",
      "rdfs:label": "Platform ffb309db-65fc-4f0a-b1d9-c1be4dbb6544",
      name: "Test Platform",
      description: "Used for materials characterization",
      iri: "http://example.org/platforms/test",
      organization: "Example Lab",
      location: "Building 5, Room 207",
      purpose: "X-ray diffraction and microscopy",
    },
    systems: [
      {
        name: "XRD System",
        type: "X-ray Diffractometer",
        description: "Rigaku SmartLab XRD",
        manufacturer: "Rigaku",
        model: "SmartLab SE",
        softwareVersion: "3.1.0",
        iri: "http://example.org/systems/xrd",
        outputFormat: "XRDML",
        observedProperty: "Crystal Structure",
        inputTypes: ["Sample"],
      },
    ],
  },
};
