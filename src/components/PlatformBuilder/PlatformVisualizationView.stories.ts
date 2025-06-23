import PlatformView from "./PlatformVizualizationView.svelte";
import type { Meta, StoryObj } from "@storybook/svelte";

const meta = {
  component: PlatformView,
  title: "SDL/Platform View",
} satisfies Meta<typeof PlatformView>;

export default meta;

export const Example: StoryObj<typeof meta> = {
  args: {
    platform: {
      uri: "http://example.org/platform1/",
      label: "Example Platform",
      subsystems: [
        { uri: "http://example.org/platform1/s1", label: "Sensor System A" },
        { uri: "http://example.org/platform1/s2", label: "Actuator B" },
      ],
    },
  },
};
