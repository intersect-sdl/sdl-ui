import type { Meta, StoryObj } from "@storybook/sveltekit";

import PropertyDisplayHarness from "./PropertyDisplay.harness.svelte";

const meta = {
	title: "SDL/Resource/PropertyDisplay",
	component: PropertyDisplayHarness,
	parameters: {
		layout: "padded",
		a11y: {
			test: "error"
		}
	}
} satisfies Meta<typeof PropertyDisplayHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

/** All `as` variants under the default `hover` mode. */
export const Default: Story = {
	args: {
		mode: "hover"
	}
};

/** Predicate badges always visible. */
export const AlwaysShowPredicates: Story = {
	args: {
		mode: "always"
	}
};

/** Predicate badges hidden entirely. */
export const PredicatesOff: Story = {
	args: {
		mode: "off"
	}
};

/** Demonstrates `RareProperties` collapsing empty children. */
export const RareDetails: Story = {
	args: {
		mode: "hover",
		showRare: true
	}
};
