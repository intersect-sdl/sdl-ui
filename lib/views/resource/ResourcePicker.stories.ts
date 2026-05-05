import type { Meta, StoryObj } from "@storybook/sveltekit";

import ResourcePickerHarness from "./ResourcePicker.harness.svelte";

const meta = {
	title: "SDL/Resource/ResourcePicker",
	component: ResourcePickerHarness,
	parameters: {
		layout: "padded",
		a11y: {
			test: "error"
		}
	}
} satisfies Meta<typeof ResourcePickerHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default — three options, no pre-selection. */
export const Default: Story = {
	args: { mode: "default" }
};

/** Trigger renders a pre-selected option (typeHint badge included). */
export const WithResults: Story = {
	args: { mode: "default", seeded: true }
};

/** Backend returns an empty list — Combobox shows the empty state. */
export const Empty: Story = {
	args: { mode: "empty" }
};

/** Query promise never resolves — spinner with role="status". */
export const Loading: Story = {
	args: { mode: "loading" }
};

/** Query rejects — error rendered in role="alert". */
export const Error: Story = {
	args: { mode: "error" }
};

/** 200 sensors — exercises virtualisation / scroll behaviour. */
export const Dense: Story = {
	args: { mode: "dense" }
};
