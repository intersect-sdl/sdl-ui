import { describe, it, expect } from "vitest";
import { render } from "@testing-library/svelte";

import PropertyDisplayHarness from "./PropertyDisplayHarness.svelte";

/**
 * PropertyDisplay must be mounted inside an `<dl>` for valid HTML,
 * and it reads the RdfMode context. The harness wraps it in a
 * PropertyList and an RdfModeProvider whose mode can be controlled
 * from the test.
 */

describe("PropertyDisplay", () => {
  it('renders nothing when value is empty and hideEmpty=true', () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [{ key: undefined, label: "Title", value: "", hideEmpty: true }],
      },
    });
    // The PropertyList dl is rendered but contains no dt/dd from the empty item
    expect(container.querySelectorAll("dt").length).toBe(0);
    expect(container.querySelectorAll("dd").length).toBe(0);
  });

  it("renders an em-dash for empty values when hideEmpty=false", () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [{ label: "Title", value: "", hideEmpty: false }],
      },
    });
    const dd = container.querySelector("dd");
    expect(dd?.textContent?.trim()).toBe("—");
  });

  it('renders a <ul role="list"> for multivalued arrays', () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [
          {
            label: "Keywords",
            predicate: "dcat:keyword",
            value: ["alpha", "beta", "gamma"],
            multivalued: true,
          },
        ],
      },
    });
    const ul = container.querySelector("dd ul");
    expect(ul).not.toBeNull();
    expect(ul?.getAttribute("role")).toBe("list");
    expect(ul?.querySelectorAll("li").length).toBe(3);
  });

  it('renders <time datetime> for as="date"', () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [
          {
            label: "Issued",
            predicate: "dct:issued",
            value: "2026-04-21",
            as: "date",
          },
        ],
      },
    });
    const time = container.querySelector("dd time");
    expect(time).not.toBeNull();
    expect(time?.getAttribute("datetime")).toBe("2026-04-21");
  });

  it('does not render the predicate badge when mode is "off"', () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [{ label: "Title", predicate: "dct:title", value: "Hello" }],
      },
    });
    // In "off" mode the predicate block is skipped entirely.
    expect(container.querySelector("dt span")?.textContent).toBe("Title");
    expect(container.textContent).not.toContain("dct:title");
  });

  it('renders RDFa property attribute on the data element', () => {
    const { container } = render(PropertyDisplayHarness, {
      props: {
        mode: "off",
        items: [{ label: "Title", predicate: "dct:title", value: "Hello" }],
      },
    });
    const data = container.querySelector("dd [property]");
    expect(data?.getAttribute("property")).toBe("dct:title");
    expect(data?.textContent).toBe("Hello");
  });
});
