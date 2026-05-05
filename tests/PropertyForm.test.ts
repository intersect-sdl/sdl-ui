import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/svelte";

import PropertyFormHarness from "./PropertyFormHarness.svelte";

describe("PropertyForm", () => {
  it("renders title and description in a header", () => {
    const { getByRole, getByText } = render(PropertyFormHarness, {
      props: { title: "Edit metadata", description: "DCAT fields" },
    });
    expect(getByRole("heading", { name: /edit metadata/i })).toBeInTheDocument();
    expect(getByText(/dcat fields/i)).toBeInTheDocument();
  });

  it("calls onsubmit when the form is submitted and prevents default", async () => {
    const onsubmit = vi.fn();
    const { getByRole } = render(PropertyFormHarness, {
      props: { onsubmit, submitLabel: "Save" },
    });
    const submit = getByRole("button", { name: /^save$/i });
    await fireEvent.click(submit);
    expect(onsubmit).toHaveBeenCalledOnce();
    expect(onsubmit.mock.calls[0][0].defaultPrevented).toBe(true);
  });

  it("calls oncancel when the cancel button is clicked", async () => {
    const oncancel = vi.fn();
    const { getByRole } = render(PropertyFormHarness, {
      props: { showCancel: true, oncancel, cancelLabel: "Cancel" },
    });
    await fireEvent.click(getByRole("button", { name: /cancel/i }));
    expect(oncancel).toHaveBeenCalledOnce();
  });

  it("disables submit and shows 'Saving…' while submitting", () => {
    const { getByRole } = render(PropertyFormHarness, {
      props: { submitting: true },
    });
    const submit = getByRole("button", { name: /saving/i });
    expect(submit).toBeDisabled();
  });

  it("renders a destructive alert when error is set", () => {
    const { getByRole, getByText } = render(PropertyFormHarness, {
      props: { error: "Missing dct:title." },
    });
    const alert = getByRole("alert");
    expect(alert).toHaveTextContent(/validation failed/i);
    expect(getByText("Missing dct:title.")).toBeInTheDocument();
  });

  it("omits cancel button when oncancel is not provided", () => {
    const { queryByRole } = render(PropertyFormHarness, {
      props: { showCancel: false },
    });
    expect(queryByRole("button", { name: /cancel/i })).toBeNull();
  });
});
