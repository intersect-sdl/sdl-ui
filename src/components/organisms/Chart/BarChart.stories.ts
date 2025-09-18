import BarChart from "./BarChart.svelte";
import type { Meta, StoryObj } from "@storybook/sveltekit";

const meta: Meta<typeof BarChart> = {
  title: "Charts/BarChart",
  component: BarChart,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A responsive bar chart using D3 for rendering and Svelte for composition.",
      },
    },
  },
  argTypes: {
    data: {
      control: "object",
      description: "Array of data points with `{ name, value }` structure",
      defaultValue: [
        { name: "A", value: 40 },
        { name: "B", value: 60 },
        { name: "C", value: 30 },
      ],
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    data: [
      { name: "A", value: 40 },
      { name: "B", value: 60 },
      { name: "C", value: 30 },
    ],
  },
};
