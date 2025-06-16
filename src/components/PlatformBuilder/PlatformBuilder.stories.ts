import SSNPlatformBuilder from "$lib/components/PlatformBuilder/PlatformBuilder.svelte";
import type { Meta, StoryObj } from "@storybook/svelte";


const meta: Meta<SSNPlatformBuilder> = {
  title: "SDL/Platform Builder",
  component: SSNPlatformBuilder,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<SSNPlatformBuilder>;

export const Default: Story = {
  name: "Default View",
  args: {},
};

export const WithPrefilledPlatform: Story = {
  name: "Prefilled Platform Info",
  args: {
    platform: {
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
