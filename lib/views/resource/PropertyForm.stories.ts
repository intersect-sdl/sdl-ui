import type { Meta, StoryObj } from "@storybook/sveltekit";

import PropertyFieldHarness from "./PropertyField.harness.svelte";

/**
 * `PropertyForm` is exercised through the same harness as
 * `PropertyField` since it is the composer that wraps a set of
 * `PropertyField`s. These stories vary the form-level state
 * (error, RdfMode, seeded values).
 */

const meta = {
	title: "SDL/Resource/PropertyForm",
	component: PropertyFieldHarness,
	parameters: {
		layout: "padded",
		a11y: {
			test: "error"
		}
	}
} satisfies Meta<typeof PropertyFieldHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Empty form ready for new-resource creation. */
export const Default: Story = {
	args: {
		mode: "hover"
	}
};

/** Form pre-populated with values (edit-existing flow). */
export const EditExisting: Story = {
	args: {
		mode: "hover",
		seeded: true
	}
};

/** Form-level error rendered as a destructive `Alert`. */
export const WithError: Story = {
	args: {
		mode: "hover",
		seeded: true,
		error: "The server rejected the submission: missing dct:title."
	}
};

/** RdfMode badges always visible. */
export const RdfMode: Story = {
	args: {
		mode: "always",
		seeded: true
	}
};
