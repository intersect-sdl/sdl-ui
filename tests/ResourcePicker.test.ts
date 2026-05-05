import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/svelte";

import ResourcePickerHarness from "./ResourcePickerHarness.svelte";

const SAMPLE = [
  { iri: "https://x/a", label: "Alpha", typeHint: "dcat:DataService" },
  { iri: "https://x/b", label: "Beta", description: "Second option" },
];

describe("ResourcePicker", () => {
  it("renders a closed combobox trigger with placeholder text", () => {
    const { getByRole } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        placeholder: "Select service…",
        ariaLabel: "Service",
      },
    });
    const trigger = getByRole("combobox", { name: /service/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveTextContent(/select service/i);
  });

  it("renders the cached selected label and typeHint badge", () => {
    const { getByRole } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        ariaLabel: "Service",
        value: SAMPLE[0].iri,
        selected: SAMPLE[0],
      },
    });
    const trigger = getByRole("combobox", { name: /service/i });
    expect(trigger).toHaveTextContent("Alpha");
    expect(trigger).toHaveTextContent("dcat:DataService");
  });

  it("exposes a clear button when a value is set and clearable=true", async () => {
    const onChange = vi.fn();
    const { getByRole, getByLabelText } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        ariaLabel: "Service",
        value: SAMPLE[0].iri,
        selected: SAMPLE[0],
        clearable: true,
        onChange,
      },
    });
    const clear = getByLabelText(/clear selection/i);
    await fireEvent.click(clear);
    expect(onChange).toHaveBeenCalledWith(null);
    // Trigger re-renders with placeholder after clear.
    expect(getByRole("combobox", { name: /service/i })).not.toHaveTextContent(
      "Alpha",
    );
  });

  it("hides the clear button when clearable=false", () => {
    const { queryByLabelText } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        ariaLabel: "Service",
        value: SAMPLE[0].iri,
        selected: SAMPLE[0],
        clearable: false,
      },
    });
    expect(queryByLabelText(/clear selection/i)).toBeNull();
  });

  it("disables the trigger when disabled=true", () => {
    const { getByRole } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        ariaLabel: "Service",
        disabled: true,
      },
    });
    expect(getByRole("combobox", { name: /service/i })).toBeDisabled();
  });

  it("forwards the id prop to the trigger button", () => {
    const { getByRole } = render(ResourcePickerHarness, {
      props: {
        options: SAMPLE,
        ariaLabel: "Service",
        id: "rp-test",
      },
    });
    expect(getByRole("combobox", { name: /service/i }).id).toBe("rp-test");
  });
});
