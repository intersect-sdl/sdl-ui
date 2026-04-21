import { describe, it, expect } from "vitest";
import { render } from "@testing-library/svelte";

import RarePropertiesHarness from "./RarePropertiesHarness.svelte";

describe("RareProperties", () => {
  it("applies sr-only when every child renders empty", () => {
    const { container } = render(RarePropertiesHarness, {
      props: {
        items: [
          { label: "A", value: "", hideEmpty: true },
          { label: "B", value: null, hideEmpty: true },
        ],
      },
    });
    const wrapper = container.querySelector("[class*='sr-only']");
    expect(wrapper).not.toBeNull();
  });

  it("does not apply sr-only when at least one child renders", () => {
    const { container } = render(RarePropertiesHarness, {
      props: {
        items: [
          { label: "A", value: "", hideEmpty: true },
          { label: "B", value: "visible", hideEmpty: true },
        ],
      },
    });
    // The outer wrapper div should not carry sr-only.
    const outer = container.firstElementChild as HTMLElement;
    expect(outer.className).not.toContain("sr-only");
  });

  it("shows the rendered-count badge when children render", () => {
    const { container } = render(RarePropertiesHarness, {
      props: {
        items: [
          { label: "A", value: "one" },
          { label: "B", value: "two" },
        ],
      },
    });
    // Accordion trigger includes "(N)" suffix when count > 0.
    const trigger = container.querySelector("button");
    expect(trigger?.textContent).toMatch(/\(2\)/);
  });
});
