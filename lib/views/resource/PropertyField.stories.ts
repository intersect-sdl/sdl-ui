import type { Meta, StoryObj } from "@storybook/sveltekit";

import PropertyFieldHarness from "./PropertyField.harness.svelte";

const meta = {
	title: "SDL/Resource/PropertyField",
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

/** Empty form — demonstrates blank widget defaults and `required` indicator. */
export const Empty: Story = {
	args: {
		mode: "hover"
	}
};

/** Pre-populated form — demonstrates the edit-existing flow. */
export const Seeded: Story = {
	args: {
		mode: "hover",
		seeded: true
	}
};

/** Predicate badges always visible (RDF mode). */
export const RdfMode: Story = {
	args: {
		mode: "always",
		seeded: false
	}
};

/** Top-level error region (e.g. server-side SHACL validation summary). */
export const WithError: Story = {
	args: {
		mode: "hover",
		seeded: true,
		error: "One or more fields failed validation."
	}
};
