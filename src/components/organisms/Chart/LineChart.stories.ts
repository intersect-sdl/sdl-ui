// LineChart.stories.ts
import LineChart from "./LineChart.svelte";

export default {
  title: "Charts/LineChart",
  component: LineChart,
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: "object",
      defaultValue: [
        { x: 0, y: 10 },
        { x: 1, y: 20 },
        { x: 2, y: 15 },
        { x: 3, y: 25 },
      ],
    },
  },
};

export const Basic = {
  args: {
    data: [
      { x: 0, y: 10 },
      { x: 1, y: 20 },
      { x: 2, y: 15 },
      { x: 3, y: 25 },
    ],
  },
};
