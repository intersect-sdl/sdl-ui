import { describe, it, expect } from "vitest";
import { render } from "@testing-library/svelte";

import Rdfa from "$lib/views/resource/Rdfa.svelte";
import RdfaProperty from "$lib/views/resource/RdfaProperty.svelte";

describe("Rdfa", () => {
  it("renders a <div> with typeof and about by default", () => {
    const { container } = render(Rdfa, {
      props: { type: "dcat:Catalog", about: "http://example.org/c" },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe("DIV");
    expect(el.getAttribute("typeof")).toBe("dcat:Catalog");
    expect(el.getAttribute("about")).toBe("http://example.org/c");
  });

  it("honours `as` for alternative host elements", () => {
    const { container } = render(Rdfa, {
      props: { type: "dcat:Dataset", about: "urn:x", as: "article" },
    });
    expect(container.firstElementChild?.tagName).toBe("ARTICLE");
  });

  it("passes through class and id", () => {
    const { container } = render(Rdfa, {
      props: {
        type: "dcat:Dataset",
        about: "urn:x",
        class: "card",
        id: "main",
      },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute("class")).toBe("card");
    expect(el.id).toBe("main");
  });
});

describe("RdfaProperty", () => {
  it("emits property attribute on a span by default with value", () => {
    const { container } = render(RdfaProperty, {
      props: { property: "dct:title", value: "My dataset" },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe("SPAN");
    expect(el.getAttribute("property")).toBe("dct:title");
    expect(el.textContent).toBe("My dataset");
  });

  it("emits lang and datatype when provided", () => {
    const { container } = render(RdfaProperty, {
      props: {
        property: "dct:title",
        value: "Titre",
        lang: "fr",
        datatype: "xsd:string",
      },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute("lang")).toBe("fr");
    expect(el.getAttribute("datatype")).toBe("xsd:string");
  });

  it('renders an <a> with href when as="a"', () => {
    const { container } = render(RdfaProperty, {
      props: {
        property: "dcat:landingPage",
        as: "a",
        href: "http://example.org",
        value: "homepage",
      },
    });
    const el = container.firstElementChild as HTMLAnchorElement;
    expect(el.tagName).toBe("A");
    expect(el.href).toContain("example.org");
  });

  it("renders empty string when value is null and no children provided", () => {
    const { container } = render(RdfaProperty, {
      props: { property: "dct:title", value: null },
    });
    expect(container.firstElementChild?.textContent).toBe("");
  });
});
