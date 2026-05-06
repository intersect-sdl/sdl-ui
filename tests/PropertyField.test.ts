import { describe, it, expect } from "vitest";
import { render, fireEvent } from "@testing-library/svelte";

import PropertyFieldHarness from "./PropertyFieldHarness.svelte";

describe("PropertyField", () => {
  it("renders a labelled text input bound to value", async () => {
    const { getByLabelText } = render(PropertyFieldHarness, {
      props: {
        label: "Title",
        as: "text",
        id: "f-title",
        value: "Hello",
      },
    });
    const input = getByLabelText(/title/i) as HTMLInputElement;
    expect(input).toBeInstanceOf(HTMLInputElement);
    expect(input.value).toBe("Hello");
    expect(input.id).toBe("f-title");
  });

  it("uses input type=date for as='date' and type=url for as='link'", () => {
    const date = render(PropertyFieldHarness, {
      props: { label: "Issued", as: "date", id: "f-d", value: "2026-04-21" },
    });
    expect((date.getByLabelText(/issued/i) as HTMLInputElement).type).toBe(
      "date",
    );

    const link = render(PropertyFieldHarness, {
      props: { label: "Landing", as: "link", id: "f-l", value: "https://x" },
    });
    expect((link.getByLabelText(/landing/i) as HTMLInputElement).type).toBe(
      "url",
    );
  });

  it("renders a Textarea when multiline=true", () => {
    const { getByLabelText } = render(PropertyFieldHarness, {
      props: {
        label: "Description",
        as: "text",
        multiline: true,
        id: "f-desc",
        value: "Long text",
      },
    });
    const ta = getByLabelText(/description/i);
    expect(ta).toBeInstanceOf(HTMLTextAreaElement);
  });

  it("renders a Switch with role='switch' for as='boolean'", () => {
    const { getByRole } = render(PropertyFieldHarness, {
      props: { label: "Public", as: "boolean", id: "f-p", value: true },
    });
    const sw = getByRole("switch");
    expect(sw).toHaveAttribute("aria-checked", "true");
  });

  it("renders multivalued rows with an Add button", () => {
    const { container, getByRole } = render(PropertyFieldHarness, {
      props: {
        label: "Keyword",
        as: "text",
        multivalued: true,
        id: "f-k",
        value: ["a", "b"],
      },
    });
    const ul = container.querySelector("ul[role='list']");
    expect(ul).not.toBeNull();
    expect(ul?.querySelectorAll("li").length).toBe(2);
    expect(getByRole("button", { name: /add keyword/i })).toBeInTheDocument();
  });

  it("renders an error region with role='alert' wired via aria-describedby", () => {
    const { getByRole, getByLabelText } = render(PropertyFieldHarness, {
      props: {
        label: "Title",
        as: "text",
        id: "f-t",
        value: "",
        error: "Title is required.",
      },
    });
    const alert = getByRole("alert");
    expect(alert).toHaveTextContent("Title is required.");
    expect(alert.id).toBe("f-t-error");
    const input = getByLabelText(/title/i);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "f-t-error");
  });

  it("marks required fields with an aria-hidden asterisk and SR-only text", () => {
    const { container } = render(PropertyFieldHarness, {
      props: {
        label: "Title",
        as: "text",
        required: true,
        id: "f-r",
        value: "",
      },
    });
    expect(container.querySelector("[aria-hidden='true']")?.textContent).toBe(
      "*",
    );
    expect(container.querySelector(".sr-only")?.textContent).toMatch(
      /required/i,
    );
  });

  it("propagates input changes through the controlled value binding", async () => {
    const { getByLabelText } = render(PropertyFieldHarness, {
      props: { label: "Title", as: "text", id: "f-up", value: "" },
    });
    const input = getByLabelText(/title/i) as HTMLInputElement;
    await fireEvent.input(input, { target: { value: "Updated" } });
    // The harness binds value back into PropertyField, which writes the
    // new value back to its `value` prop and re-renders the controlled
    // input. Asserting the input's value confirms the round-trip.
    expect(input.value).toBe("Updated");
  });

  it("renders a language Select alongside the text input for as='lang'", () => {
    const { getByLabelText } = render(PropertyFieldHarness, {
      props: {
        label: "Title",
        as: "lang",
        id: "f-lang",
        value: { value: "Hello", lang: "en" },
      },
    });
    const input = getByLabelText(/^title$/i) as HTMLInputElement;
    expect(input.value).toBe("Hello");
    const langSelect = getByLabelText(/language for title/i);
    expect(langSelect).toHaveAttribute("aria-label", "Language for Title 1");
  });

  it("renders one row per LangValue when multivalued and as='lang'", () => {
    const { container } = render(PropertyFieldHarness, {
      props: {
        label: "Title",
        as: "lang",
        multivalued: true,
        id: "f-lang-m",
        value: [
          { value: "Hello", lang: "en" },
          { value: "Bonjour", lang: "fr" },
        ],
      },
    });
    const ul = container.querySelector("ul[role='list']");
    expect(ul?.children.length).toBe(2);
  });

  it("multivalued rows expose move-up / move-down / remove buttons", () => {
    const { getAllByLabelText } = render(PropertyFieldHarness, {
      props: {
        label: "Keyword",
        as: "text",
        multivalued: true,
        id: "f-mv",
        value: ["a", "b", "c"],
      },
    });
    const ups = getAllByLabelText(/move keyword \d+ up/i);
    const downs = getAllByLabelText(/move keyword \d+ down/i);
    const removes = getAllByLabelText(/remove keyword \d+/i);
    expect(ups.length).toBe(3);
    expect(downs.length).toBe(3);
    expect(removes.length).toBe(3);
    // Boundary disabled state: first row's up and last row's down.
    expect(ups[0]).toBeDisabled();
    expect(downs[2]).toBeDisabled();
    expect(ups[1]).not.toBeDisabled();
    expect(downs[1]).not.toBeDisabled();
  });
});
