import BulletGraph from "./BulletGraph.svelte";

export default {
  title: "Charts/BulletGraph",
  component: BulletGraph,
  tags: ["autodocs"],
  argTypes: {
    ranges: {
      control: "object",
      defaultValue: [60, 80, 100],
    },
    actual: {
      control: "number",
      defaultValue: 73,
    },
    target: {
      control: "number",
      defaultValue: 90,
    },
  },
};

export const Basic = {
  args: {
    ranges: [60, 80, 100],
    actual: 73,
    target: 90,
  },
};
