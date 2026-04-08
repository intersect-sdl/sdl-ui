import type { Meta, StoryObj } from "@storybook/sveltekit";
import Sidebar from "./Sidebar.svelte";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: { type: "select" },
      options: ["left", "right"],
    },
  },
} satisfies Meta<Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {position: 'left'},
};
